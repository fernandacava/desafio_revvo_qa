describe("Cadastro de curso - Moodle (BaseUrl configurável)", () => {
  const now = Date.now();
  const course = {
    fullname: `Desafio Revvo QA ${now}`,
    shortname: `REVVOQA_${now}`,
    idnumber: `${now}`.slice(-8),
  };

  beforeEach(() => {
    cy.loginMoodle();
    cy.setLanguagePtBr();
  });

  it("Deve criar curso com sucesso", () => {
    cy.goToAddNewCourseDirect();

    cy.get('input[name="fullname"]').clear().type(course.fullname);
    cy.get('input[name="shortname"]').clear().type(course.shortname);
    cy.get('input[name="idnumber"]').scrollIntoView().clear().type(course.idnumber);

    cy.screenshot("curso_form_preenchido");

    cy.get("body").then(($b) => {
      if ($b.find("#id_saveanddisplay").length) {
        cy.get("#id_saveanddisplay").click();
      } else if ($b.find("#id_savechanges").length) {
        cy.get("#id_savechanges").click();
      } else {
        cy.contains("button, input", /Salvar|Save/i).first().click();
      }
    });

    cy.url().should("include", "/course/view.php");
    cy.screenshot("curso_criado_sucesso");
  });
});
