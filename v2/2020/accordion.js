! function n(a, s, d) {
    function l(r, e) {
        if (!s[r]) {
            if (!a[r]) {
                var t = "function" == typeof require && require;
                if (!e && t) return t(r, !0);
                if (c) return c(r, !0);
                var o = new Error("Cannot find module '" + r + "'");
                throw o.code = "MODULE_NOT_FOUND", o
            }
            var i = s[r] = {
                exports: {}
            };
            a[r][0].call(i.exports, function(e) {
                return l(a[r][1][e] || e)
            }, i, i.exports, n, a, s, d)
        }
        return s[r].exports
    }
    for (var c = "function" == typeof require && require, e = 0; e < d.length; e++) l(d[e]);
    return l
}({
    1: [function(e, r, t) {
        $(document).on("click", ".js-toggleSection", function() {
            var e, r = $(this);
            r.data("trigger-id") ? e = $("#" + r.data("trigger-id")) : r.data("trigger-class") && (e = $("." + r.data("trigger-class")));
            if (e) {
                e.toggle();
                var t = $(this).find(".showOrHide"),
                    o = $(this).find(".expandCollapseTriangle");
                e.is(":visible") ? (t.text("Hide"), o.removeClass("collapsed"), o.addClass("expanded")) : (t.text("Show"), o.addClass("collapsed"), o.removeClass("expanded"))
            } else console.error("ERROR - found no section to toggle")
        })
    }, {}]
}, {}, [1]);