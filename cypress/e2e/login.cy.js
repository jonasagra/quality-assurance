describe('OrangeHRM', () => {

  // Caso de teste: Credenciais válidas

  it('Valid credentials', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').should('contain', 'Dashboard')
  });

  // Caso de teste: Credenciais inválidas

  it('Invalid credentials', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin13')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').contains('Dashboard')
  })

  // Caso de teste: Credenciais vazias

  it('Empty credentials', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('button[type="submit"]').click()
    cy.contains('Required').should('be.visible')
    cy.url().should('include', '/auth/login')
     cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').contains('Dashboard')
  })

  // Caso de teste: Credenciais com caracteres especiais

  it('Special characters credentials', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin!')
    cy.get('[name="password"]').type('admin123!@#$%^&*()')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').contains('Dashboard')
  })

    // Caso de teste: Acima de 10 caracteres

  it('More than 10 characters', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin12345')
    cy.get('[name="password"]').type('admin12345')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').contains('Dashboard')
  })

  // Caso de teste: Credenciais com overflow de caracteres

  it('Overflow credentials', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin'.repeat(50), { delay: 0 })
    cy.get('[name="password"]').type('admin123'.repeat(50), { delay: 0 })
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').contains('Dashboard')
  })

  // Esqueceu a senha

    it('Forgot password', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.contains('Forgot your password?').click()
    cy.get('[name="username"]').type('Admin')
    cy.get('button[type="submit"]').click()
  });

  // Acesso ao Dashboard

  it('Dashboard page', () => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    cy.get('[name="username"]').type('Admin')
    cy.get('[name="password"]').type('admin123')
    cy.get('button[type="submit"]').click()
    cy.get('.oxd-topbar-header-breadcrumb > .oxd-text').contains('Dashboard')
    cy.get('.oxd-userdropdown-name').contains('manda user')
    cy.url().should('include','/dashboard')
  });

})
