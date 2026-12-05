package org.jahia.modules.bootstrap4;

import org.junit.Test;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

public class FunctionsTest {

    @Test
    public void replaceAllReplacesEveryMatch() {
        assertEquals("a-b-c", Functions.replaceAll("a b c", " ", "-"));
    }

    @Test
    public void replaceAllSupportsRegexPatterns() {
        assertEquals("abc", Functions.replaceAll("a1b2c3", "[0-9]", ""));
    }

    @Test
    public void replaceAllReturnsSameStringWhenNoMatch() {
        assertEquals("hello", Functions.replaceAll("hello", "z", "Z"));
    }

    @Test
    public void isWebLinkAcceptsWebAndContactAddresses() {
        assertTrue(Functions.isWebLink("https://www.example.com/team?q=R%26D#top"));
        assertTrue(Functions.isWebLink("http://"));
        assertTrue(Functions.isWebLink("  HTTPS://Example.com/"));
        assertTrue(Functions.isWebLink("mailto:team@example.com"));
        assertTrue(Functions.isWebLink("tel:+33123456789"));
    }

    @Test
    public void isWebLinkAcceptsRelativeAddresses() {
        assertTrue(Functions.isWebLink(""));
        assertTrue(Functions.isWebLink("/sites/digitall/home.html"));
        assertTrue(Functions.isWebLink("contact.html"));
        assertTrue(Functions.isWebLink("#section-2"));
        assertTrue(Functions.isWebLink("?page=2"));
        assertTrue(Functions.isWebLink("//cdn.example.com/file.pdf"));
        assertTrue(Functions.isWebLink("docs/a:b.html"));
    }

    @Test
    public void isWebLinkKeepsOtherAddressTypesOut() {
        assertFalse(Functions.isWebLink(null));
        assertFalse(Functions.isWebLink("ftp://files.example.com/report.zip"));
        assertFalse(Functions.isWebLink(" Skype:team.call"));
        assertFalse(Functions.isWebLink("f\ttp://files.example.com/"));
        assertFalse(Functions.isWebLink("news\n:comp.lang.java"));
    }
}
