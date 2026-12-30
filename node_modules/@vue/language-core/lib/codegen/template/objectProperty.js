"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateObjectProperty = generateObjectProperty;
exports.generateDynamicObjectProperty = generateDynamicObjectProperty;
exports.getDynamicArgExpression = getDynamicArgExpression;
const shared_1 = require("@vue/shared");
const names_1 = require("../names");
const utils_1 = require("../utils");
const boundary_1 = require("../utils/boundary");
const camelized_1 = require("../utils/camelized");
const stringLiteralKey_1 = require("../utils/stringLiteralKey");
const interpolation_1 = require("./interpolation");
/** The key of a property whose name the template writes, like an attribute, a static argument or a modifier. */
function* generateObjectProperty(code, offset, features, shouldCamelize = false) {
    if (shouldCamelize) {
        if (utils_1.identifierRE.test((0, shared_1.camelize)(code))) {
            yield* (0, camelized_1.generateCamelized)(code, 'template', offset, features);
        }
        else {
            const boundary = yield* boundary_1.Boundary.start('template', offset, offset + code.length, features);
            yield `'`;
            yield* (0, camelized_1.generateCamelized)(code, 'template', offset, boundary.features);
            yield `'`;
            yield boundary.end();
        }
    }
    else {
        if (utils_1.identifierRE.test(code)) {
            yield [code, 'template', offset, features];
        }
        else {
            yield* (0, stringLiteralKey_1.generateStringLiteralKey)(code, offset, features);
        }
    }
}
/** The computed key of a property named by a dynamic argument, like `:[name]` or `#[name]`. */
function* generateDynamicObjectProperty(options, ctx, arg, features, shouldBeConstant = false) {
    if (shouldBeConstant) {
        yield* (0, interpolation_1.generateInterpolation)(options, ctx, options.template, features, getDynamicArgExpression(arg), arg.loc.start.offset + 1, `[${names_1.names.tryAsConstant}(`, `)]`);
    }
    else {
        yield* (0, interpolation_1.generateInterpolation)(options, ctx, options.template, features, `[${getDynamicArgExpression(arg)}]`, arg.loc.start.offset);
    }
}
/**
 * The expression of a dynamic argument like `:[name]`, at the offset after its `[`. It is read from the source as the
 * parser reads it, from inside the brackets, a closing one missing too, as while it is typed: the transforms rewrite
 * `content` (`v-bind` appends `|| ""`).
 */
function getDynamicArgExpression(arg) {
    return arg.loc.source.slice(1, -1);
}
//# sourceMappingURL=objectProperty.js.map