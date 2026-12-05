import {addComponent, addPage, pageUrl, publishSite, setUpSite, tearDownSite} from '../support/bootstrap4';

// Values an editor could type in a label or a CSS class field
const teamName = 'R&D <b>team</b>';
const stagingName = 'Q&A "staging" <u';

const siteKey = 'bootstrap4labels';
const pageName = 'labels';
const ids: Record<string, string> = {};

describe('Bootstrap 4 - labels and CSS classes typed by editors', () => {
    before(() => {
        cy.login();
        setUpSite(siteKey);
        addPage(siteKey, pageName);

        addComponent(siteKey, pageName, {
            name: 'team-button',
            primaryNodeType: 'bootstrap4nt:button',
            mixins: ['bootstrap4mix:externalLink'],
            properties: [
                {name: 'jcr:title', value: teamName, language: 'en'},
                {name: 'buttonType', value: 'externalLink'},
                {name: 'externalLink', value: 'https://www.example.com/team'}
            ]
        }).then(id => {
            ids.teamButton = id;
        });
        addComponent(siteKey, pageName, {
            name: 'staging-button',
            primaryNodeType: 'bootstrap4nt:button',
            mixins: ['bootstrap4mix:externalLink', 'bootstrap4mix:buttonAdvancedSettings'],
            properties: [
                {name: 'jcr:title', value: stagingName, language: 'en'},
                {name: 'buttonType', value: 'externalLink'},
                {name: 'externalLink', value: 'https://www.example.com/staging'},
                {name: 'cssClass', value: stagingName}
            ]
        }).then(id => {
            ids.stagingButton = id;
        });
        addComponent(siteKey, pageName, {
            name: 'team-card',
            primaryNodeType: 'bootstrap4nt:card',
            mixins: ['bootstrap4mix:cardAdvancedSettings'],
            properties: [
                {name: 'jcr:title', value: teamName, language: 'en'},
                {name: 'cssClass', value: `card ${stagingName}`}
            ]
        });
        addComponent(siteKey, pageName, {
            name: 'staging-breadcrumb',
            primaryNodeType: 'bootstrap4nt:breadcrumb',
            mixins: ['bootstrap4mix:advancedBreadcrumb'],
            properties: [{name: 'cssClass', value: stagingName}]
        });

        publishSite(siteKey);
    });

    after(() => {
        cy.login();
        tearDownSite(siteKey);
    });

    beforeEach(() => {
        cy.visit(pageUrl(siteKey, pageName));
    });

    it('shows the button title as typed', () => {
        cy.get(`#button_${ids.teamButton}`).should('have.text', teamName);
        cy.get(`#button_${ids.teamButton} b`).should('not.exist');
        cy.get(`#button_${ids.stagingButton}`).should('have.text', stagingName);
        cy.get(`#button_${ids.stagingButton} u`).should('not.exist');
    });

    it('keeps the button CSS class as typed', () => {
        cy.get(`#button_${ids.stagingButton}`)
            .should('have.attr', 'class')
            .and('contain', stagingName);
    });

    it('shows the card title as typed', () => {
        cy.get('.card-header').should('have.text', teamName);
        cy.get('.card-header b').should('not.exist');
    });

    it('keeps the card CSS class as typed', () => {
        cy.get('.card-header').parent().should('have.attr', 'class', `card ${stagingName}`);
    });

    it('keeps the breadcrumb CSS class as typed', () => {
        cy.get('nav ol.breadcrumb')
            .should('have.attr', 'class')
            .and('contain', stagingName);
        cy.get('nav ol.breadcrumb li').last().should('have.text', pageName);
    });
});
