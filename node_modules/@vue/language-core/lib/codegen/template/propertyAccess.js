"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generatePropertyAccess = generatePropertyAccess;
const language_core_1 = require("@volar/language-core");
const utils_1 = require("../utils");
const stringLiteralKey_1 = require("../utils/stringLiteralKey");
/** The access of a property whose name the template writes, like a tag name or a static slot name. */
function* generatePropertyAccess(code, offset, features) {
    if (utils_1.identifierRE.test(code)) {
        // the dot makes TypeScript check that the name exists; the source writes a name, not a property access, so
        // the error about how a property from an index signature must be accessed (TS4111) is not about the source
        yield `.`;
        yield [code, 'template', offset, {
                ...features,
                verification: features.verification && {
                    shouldReport: (source, errorCode) => String(errorCode) !== '4111' && (0, language_core_1.shouldReportDiagnostics)(features, source, errorCode),
                },
            }];
    }
    else {
        yield `[`;
        yield* (0, stringLiteralKey_1.generateStringLiteralKey)(code, offset, features);
        yield `]`;
    }
}
//# sourceMappingURL=propertyAccess.js.map