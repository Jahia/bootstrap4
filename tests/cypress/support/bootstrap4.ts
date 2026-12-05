import {addNode, createSite, deleteSite, enableModule, publishAndWaitJobEnding} from '@jahia/cypress';

export interface Property {
    name: string
    value: string
    language?: string
}

const LANGUAGE = 'en';

/** Creates a site on the minimal "empty-templates" template set, with the bootstrap4 modules enabled. */
export const setUpSite = (siteKey: string): void => {
    deleteSite(siteKey);
    createSite(siteKey, {templateSet: 'empty-templates', serverName: 'localhost', locale: LANGUAGE});
    enableModule('bootstrap4-core', siteKey);
    enableModule('bootstrap4-components', siteKey);
};

export const tearDownSite = (siteKey: string): void => {
    deleteSite(siteKey);
};

/** A page under home, on the "empty" template, with its "pagecontent" area ready for components. */
export const addPage = (siteKey: string, pageName: string, title = pageName): void => {
    addNode({
        parentPathOrId: `/sites/${siteKey}/home`,
        name: pageName,
        primaryNodeType: 'jnt:page',
        properties: [
            {name: 'jcr:title', value: title, language: LANGUAGE},
            {name: 'j:templateName', value: 'empty'}
        ],
        children: [{name: 'pagecontent', primaryNodeType: 'jnt:contentList'}]
    });
};

export interface Component {
    name: string
    primaryNodeType: string
    properties: Property[]
    mixins?: string[]
}

/** Adds a component to the page area and yields its identifier. */
export const addComponent = (siteKey: string, pageName: string, component: Component): Cypress.Chainable<string> => {
    return addNode({
        parentPathOrId: `/sites/${siteKey}/home/${pageName}/pagecontent`,
        name: component.name,
        primaryNodeType: component.primaryNodeType,
        properties: component.properties,
        mixins: component.mixins || []
    }).then(response => response.data.jcr.addNode.uuid as string);
};

export const publishSite = (siteKey: string): void => {
    publishAndWaitJobEnding(`/sites/${siteKey}`, [LANGUAGE]);
};

export const pageUrl = (siteKey: string, pageName: string): string =>
    `/cms/render/live/${LANGUAGE}/sites/${siteKey}/home/${pageName}.html`;
