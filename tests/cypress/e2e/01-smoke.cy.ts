import {addComponent, addPage, pageUrl, publishSite, setUpSite, tearDownSite} from '../support/bootstrap4';

const siteKey = 'bootstrap4smoke';
const pageName = 'welcome';

describe('Bootstrap 4 - deployment', () => {
    before(() => {
        cy.login();
        setUpSite(siteKey);
        addPage(siteKey, pageName, 'Welcome');
        addComponent(siteKey, pageName, {
            name: 'welcome-card',
            primaryNodeType: 'bootstrap4nt:card',
            properties: [{name: 'jcr:title', value: 'Welcome to the team', language: 'en'}]
        });
        publishSite(siteKey);
    });

    after(() => {
        cy.login();
        tearDownSite(siteKey);
    });

    it('has the bootstrap4 modules started', () => {
        cy.apollo({queryFile: 'graphql/jcr/query/getStartedModulesVersion.graphql'}).then(response => {
            const ids = (response.data.dashboard.modules as {id: string}[]).map(module => module.id);
            expect(ids).to.include.members(['bootstrap4-core', 'bootstrap4-components']);
        });
    });

    it('renders a page of the site', () => {
        cy.request(pageUrl(siteKey, pageName)).its('status').should('eq', 200);
    });

    it('renders a card on the page', () => {
        cy.visit(pageUrl(siteKey, pageName));
        cy.get('.card .card-header').should('have.text', 'Welcome to the team');
    });
});
