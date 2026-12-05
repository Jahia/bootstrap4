package org.jahia.modules.bootstrap4;

import java.util.Locale;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public final class Functions {

    private static final Pattern URL_SCHEME = Pattern.compile("^([a-zA-Z][a-zA-Z0-9+.-]*):");
    private static final Pattern IGNORED_URL_CHARS = Pattern.compile("[\\x00-\\x20]");
    private static final Set<String> WEB_LINK_SCHEMES = Set.of("http", "https", "mailto", "tel");

    private Functions() {
        //
    }

    public static String replaceAll(String string, String pattern, String replacement) {
        return string.replaceAll(pattern, replacement);
    }

    /**
     * Returns true when the given link is a relative address or an http, https, mailto or tel address.
     */
    public static boolean isWebLink(String url) {
        if (url == null) {
            return false;
        }
        Matcher scheme = URL_SCHEME.matcher(IGNORED_URL_CHARS.matcher(url).replaceAll(""));
        return !scheme.find() || WEB_LINK_SCHEMES.contains(scheme.group(1).toLowerCase(Locale.ROOT));
    }

}
