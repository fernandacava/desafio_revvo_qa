Cypress.Commands.add("loginMoodle", () => {
  const user = Cypress.env("MOODLE_USER");
  const pass = Cypress.env("MOODLE_PASS");

  cy.visit("/login/index.php", { failOnStatusCode: false });

  // If the demo URL is down (404), fail with a clearer message.
  cy.get("body").then(($b) => {
    const title = $b.find("h1").text().trim();
    const txt = $b.text().toLowerCase();
    if (txt.includes("404") || txt.includes("not found") || title.includes("404")) {
      throw new Error(
        "A página /login/index.php retornou 404. Verifique MOODLE_BASEURL (sandbox311 pode estar fora do ar)."
      );
    }
  });

  cy.get('input[name="username"]').clear().type(user, { log: false });
  cy.get('input[name="password"]').clear().type(pass, { log: false });

  cy.get('button[type="submit"], input[type="submit"], #loginbtn')
    .filter(":visible")
    .first()
    .click();

  cy.url().should("not.include", "/login/index.php");
});

Cypress.Commands.add("setLanguagePtBr", () => {
  cy.visit("/?lang=pt_br", { failOnStatusCode: false });
});

Cypress.Commands.add("goToAddNewCourseDirect", () => {
  // These URLs are stable in standard Moodle installs for admin users.
  cy.visit("/admin/search.php", { failOnStatusCode: false });
  cy.visit("/course/edit.php?category=1", { failOnStatusCode: false });
  cy.url().should("include", "/course/edit.php");
});
