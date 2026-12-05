import {addComponent, addPage, pageUrl, publishSite, setUpSite, tearDownSite} from '../support/bootstrap4';

const siteKey = 'bootstrap4links';
const pageName = 'links';
const ids: Record<string, string> = {};

const addLinkButton = (name: string, title: string, externalLink: string): Cypress.Chainable<string> =>
    addComponent(siteKey, pageName, {
        name,
        primaryNodeType: 'bootstrap4nt:button',
        mixins: ['bootstrap4mix:externalLink'],
        properties: [
            {name: 'jcr:title', value: title, language: 'en'},
            {name: 'buttonType', value: 'externalLink'},
            {name: 'externalLink', value: externalLink}
        ]
    });

describe('Bootstrap 4 - external link buttons', () => {
    before(() => {
        cy.login();
        setUpSite(siteKey);
        addPage(siteKey, pageName);
        addLinkButton('website', 'Our website', 'https://www.example.com/a').then(id => {
            ids.website = id;
        });
        addLinkButton('files', 'Our files', 'ftp://files.example.com/a').then(id => {
            ids.files = id;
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

    it('links a button to the https address it was given', () => {
        cy.get(`#button_${ids.website}`)
            .should('have.attr', 'href', 'https://www.example.com/a')
            .and('have.text', 'Our website');
    });

    it('links a button with an address of another scheme to #', () => {
        cy.get(`#button_${ids.files}`)
            .should('have.attr', 'href', '#')
            .and('have.text', 'Our files');
    });
});
