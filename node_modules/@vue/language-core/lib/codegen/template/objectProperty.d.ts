import type * as CompilerDOM from '@vue/compiler-dom';
import type { Code, VueCodeInformation } from '../../types';
import type { TemplateCodegenContext } from './context';
import type { TemplateCodegenOptions } from './index';
/** The key of a property whose name the template writes, like an attribute, a static argument or a modifier. */
export declare function generateObjectProperty(code: string, offset: number, features: VueCodeInformation, shouldCamelize?: boolean): Generator<Code>;
/** The computed key of a property named by a dynamic argument, like `:[name]` or `#[name]`. */
export declare function generateDynamicObjectProperty(options: TemplateCodegenOptions, ctx: TemplateCodegenContext, arg: CompilerDOM.SimpleExpressionNode, features: VueCodeInformation, shouldBeConstant?: boolean): Generator<Code>;
/**
 * The expression of a dynamic argument like `:[name]`, at the offset after its `[`. It is read from the source as the
 * parser reads it, from inside the brackets, a closing one missing too, as while it is typed: the transforms rewrite
 * `content` (`v-bind` appends `|| ""`).
 */
export declare function getDynamicArgExpression(arg: CompilerDOM.SimpleExpressionNode): string;
