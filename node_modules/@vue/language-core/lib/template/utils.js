"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStructuralDirectiveTransform = createStructuralDirectiveTransform;
exports.cloneLoc = cloneLoc;
exports.setInnerLocs = setInnerLocs;
const compiler_dom_1 = require("@vue/compiler-dom");
const shared_1 = require("@vue/shared");
function createStructuralDirectiveTransform(name, fn) {
    const matches = (0, shared_1.isString)(name)
        ? (n) => n === name
        : (n) => name.test(n);
    return (node, context) => {
        if (node.type === compiler_dom_1.NodeTypes.ELEMENT) {
            const { props } = node;
            const exitFns = [];
            for (let i = 0; i < props.length; i++) {
                const prop = props[i];
                if (prop.type === compiler_dom_1.NodeTypes.DIRECTIVE && matches(prop.name)) {
                    props.splice(i, 1);
                    i--;
                    const onExit = fn(node, prop, context);
                    if (onExit) {
                        exitFns.push(onExit);
                    }
                }
            }
            return exitFns;
        }
    };
}
function cloneLoc(loc) {
    return {
        start: { ...loc.start },
        end: { ...loc.end },
        source: loc.source,
    };
}
/**
 * Gives every element the location of its content, from the end of its start tag to the end of its last child, as the
 * parser does for the root blocks of an SFC only. It is taken before the transforms, which remove `v-if` and `v-for`
 * from the props and replace children by nodes whose locations no longer show where the content ends.
 */
function setInnerLocs(parent, source) {
    for (const node of parent.children) {
        if (node.type !== compiler_dom_1.NodeTypes.ELEMENT) {
            continue;
        }
        const { loc, props, children } = node;
        const startTagEnd = source.indexOf('>', Math.max(loc.start.offset + 1 + node.tag.length, ...props.map(prop => prop.loc.end.offset))) + 1;
        const start = (0, compiler_dom_1.advancePositionWithClone)(loc.start, source.slice(loc.start.offset, startTagEnd));
        const end = children.length ? { ...children[children.length - 1].loc.end } : { ...start };
        node.innerLoc = { start, end, source: source.slice(start.offset, end.offset) };
        setInnerLocs(node, source);
    }
}
//# sourceMappingURL=utils.js.map