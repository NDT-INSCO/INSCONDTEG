import { a as __toESM, t as __commonJSMin } from "./rolldown-runtime-oLLnCvco.js";
//#region node_modules/react/cjs/react.production.js
/**
* @license React
* react.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_PORTAL_TYPE = Symbol.for("react.portal");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
	var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
	var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
	var REACT_CONTEXT_TYPE = Symbol.for("react.context");
	var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
	var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
	var REACT_MEMO_TYPE = Symbol.for("react.memo");
	var REACT_LAZY_TYPE = Symbol.for("react.lazy");
	var REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
	var REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition");
	var MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
	function getIteratorFn(maybeIterable) {
		if (null === maybeIterable || "object" !== typeof maybeIterable) return null;
		maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
		return "function" === typeof maybeIterable ? maybeIterable : null;
	}
	var ReactNoopUpdateQueue = {
		isMounted: function() {
			return !1;
		},
		enqueueForceUpdate: function() {},
		enqueueReplaceState: function() {},
		enqueueSetState: function() {}
	};
	var assign = Object.assign;
	var emptyObject = {};
	function Component(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	Component.prototype.isReactComponent = {};
	Component.prototype.setState = function(partialState, callback) {
		if ("object" !== typeof partialState && "function" !== typeof partialState && null != partialState) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
		this.updater.enqueueSetState(this, partialState, callback, "setState");
	};
	Component.prototype.forceUpdate = function(callback) {
		this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
	};
	function ComponentDummy() {}
	ComponentDummy.prototype = Component.prototype;
	function PureComponent(props, context, updater) {
		this.props = props;
		this.context = context;
		this.refs = emptyObject;
		this.updater = updater || ReactNoopUpdateQueue;
	}
	var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
	pureComponentPrototype.constructor = PureComponent;
	assign(pureComponentPrototype, Component.prototype);
	pureComponentPrototype.isPureReactComponent = !0;
	var isArrayImpl = Array.isArray;
	function noop() {}
	var ReactSharedInternals = {
		H: null,
		A: null,
		T: null,
		S: null
	};
	var hasOwnProperty = Object.prototype.hasOwnProperty;
	function ReactElement(type, key, props) {
		var refProp = props.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== refProp ? refProp : null,
			props
		};
	}
	function cloneAndReplaceKey(oldElement, newKey) {
		return ReactElement(oldElement.type, newKey, oldElement.props);
	}
	function isValidElement(object) {
		return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
	}
	function escape(key) {
		var escaperLookup = {
			"=": "=0",
			":": "=2"
		};
		return "$" + key.replace(/[=:]/g, function(match) {
			return escaperLookup[match];
		});
	}
	var userProvidedKeyEscapeRegex = /\/+/g;
	function getElementKey(element, index) {
		return "object" === typeof element && null !== element && null != element.key ? escape("" + element.key) : index.toString(36);
	}
	function resolveThenable(thenable) {
		switch (thenable.status) {
			case "fulfilled": return thenable.value;
			case "rejected": throw thenable.reason;
			default: switch ("string" === typeof thenable.status ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(function(fulfilledValue) {
				"pending" === thenable.status && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
			}, function(error) {
				"pending" === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			})), thenable.status) {
				case "fulfilled": return thenable.value;
				case "rejected": throw thenable.reason;
			}
		}
		throw thenable;
	}
	function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
		var type = typeof children;
		if ("undefined" === type || "boolean" === type) children = null;
		var invokeCallback = !1;
		if (null === children) invokeCallback = !0;
		else switch (type) {
			case "bigint":
			case "string":
			case "number":
				invokeCallback = !0;
				break;
			case "object": switch (children.$$typeof) {
				case REACT_ELEMENT_TYPE:
				case REACT_PORTAL_TYPE:
					invokeCallback = !0;
					break;
				case REACT_LAZY_TYPE: return invokeCallback = children._init, mapIntoArray(invokeCallback(children._payload), array, escapedPrefix, nameSoFar, callback);
			}
		}
		if (invokeCallback) return callback = callback(children), invokeCallback = "" === nameSoFar ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", null != invokeCallback && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
			return c;
		})) : null != callback && (isValidElement(callback) && (callback = cloneAndReplaceKey(callback, escapedPrefix + (null == callback.key || children && children.key === callback.key ? "" : ("" + callback.key).replace(userProvidedKeyEscapeRegex, "$&/") + "/") + invokeCallback)), array.push(callback)), 1;
		invokeCallback = 0;
		var nextNamePrefix = "" === nameSoFar ? "." : nameSoFar + ":";
		if (isArrayImpl(children)) for (var i = 0; i < children.length; i++) nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if (i = getIteratorFn(children), "function" === typeof i) for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done;) nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(nameSoFar, array, escapedPrefix, type, callback);
		else if ("object" === type) {
			if ("function" === typeof children.then) return mapIntoArray(resolveThenable(children), array, escapedPrefix, nameSoFar, callback);
			array = String(children);
			throw Error("Objects are not valid as a React child (found: " + ("[object Object]" === array ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead.");
		}
		return invokeCallback;
	}
	function mapChildren(children, func, context) {
		if (null == children) return children;
		var result = [], count = 0;
		mapIntoArray(children, result, "", "", function(child) {
			return func.call(context, child, count++);
		});
		return result;
	}
	function lazyInitializer(payload) {
		if (-1 === payload._status) {
			var ctor = payload._result, thenable = ctor();
			thenable.then(function(moduleObject) {
				if (0 === payload._status || -1 === payload._status) payload._status = 1, payload._result = moduleObject, void 0 === thenable.status && (thenable.status = "fulfilled", thenable.value = moduleObject);
			}, function(error) {
				if (0 === payload._status || -1 === payload._status) payload._status = 2, payload._result = error, void 0 === thenable.status && (thenable.status = "rejected", thenable.reason = error);
			});
			-1 === payload._status && (payload._status = 0, payload._result = thenable);
		}
		if (1 === payload._status) return payload._result.default;
		throw payload._result;
	}
	var reportGlobalError = "function" === typeof reportError ? reportError : function(error) {
		if ("object" === typeof window && "function" === typeof window.ErrorEvent) {
			var event = new window.ErrorEvent("error", {
				bubbles: !0,
				cancelable: !0,
				message: "object" === typeof error && null !== error && "string" === typeof error.message ? String(error.message) : String(error),
				error
			});
			if (!window.dispatchEvent(event)) return;
		} else if ("object" === typeof process && "function" === typeof process.emit) {
			process.emit("uncaughtException", error);
			return;
		}
		console.error(error);
	};
	function startTransition(scope) {
		var prevTransition = ReactSharedInternals.T, currentTransition = {};
		currentTransition.types = null !== prevTransition ? prevTransition.types : null;
		ReactSharedInternals.T = currentTransition;
		try {
			var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
			null !== onStartTransitionFinish && onStartTransitionFinish(currentTransition, returnValue);
			"object" === typeof returnValue && null !== returnValue && "function" === typeof returnValue.then && returnValue.then(noop, reportGlobalError);
		} catch (error) {
			reportGlobalError(error);
		} finally {
			null !== prevTransition && null !== currentTransition.types && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
		}
	}
	function addTransitionType(type) {
		var transition = ReactSharedInternals.T;
		if (null !== transition) {
			var transitionTypes = transition.types;
			null === transitionTypes ? transition.types = [type] : -1 === transitionTypes.indexOf(type) && transitionTypes.push(type);
		} else startTransition(addTransitionType.bind(null, type));
	}
	var Children = {
		map: mapChildren,
		forEach: function(children, forEachFunc, forEachContext) {
			mapChildren(children, function() {
				forEachFunc.apply(this, arguments);
			}, forEachContext);
		},
		count: function(children) {
			var n = 0;
			mapChildren(children, function() {
				n++;
			});
			return n;
		},
		toArray: function(children) {
			return mapChildren(children, function(child) {
				return child;
			}) || [];
		},
		only: function(children) {
			if (!isValidElement(children)) throw Error("React.Children.only expected to receive a single React element child.");
			return children;
		}
	};
	exports.Activity = REACT_ACTIVITY_TYPE;
	exports.Children = Children;
	exports.Component = Component;
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.Profiler = REACT_PROFILER_TYPE;
	exports.PureComponent = PureComponent;
	exports.StrictMode = REACT_STRICT_MODE_TYPE;
	exports.Suspense = REACT_SUSPENSE_TYPE;
	exports.ViewTransition = REACT_VIEW_TRANSITION_TYPE;
	exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
	exports.__COMPILER_RUNTIME = {
		__proto__: null,
		c: function(size) {
			return ReactSharedInternals.H.useMemoCache(size);
		}
	};
	exports.addTransitionType = addTransitionType;
	exports.cache = function(fn) {
		return function() {
			return fn.apply(null, arguments);
		};
	};
	exports.cacheSignal = function() {
		return null;
	};
	exports.cloneElement = function(element, config, children) {
		if (null === element || void 0 === element) throw Error("The argument must be a React element, but you passed " + element + ".");
		var props = assign({}, element.props), key = element.key;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) !hasOwnProperty.call(config, propName) || "key" === propName || "__self" === propName || "__source" === propName || "ref" === propName && void 0 === config.ref || (props[propName] = config[propName]);
		var propName = arguments.length - 2;
		if (1 === propName) props.children = children;
		else if (1 < propName) {
			for (var childArray = Array(propName), i = 0; i < propName; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		return ReactElement(element.type, key, props);
	};
	exports.createContext = function(defaultValue) {
		defaultValue = {
			$$typeof: REACT_CONTEXT_TYPE,
			_currentValue: defaultValue,
			_currentValue2: defaultValue,
			_threadCount: 0,
			Provider: null,
			Consumer: null
		};
		defaultValue.Provider = defaultValue;
		defaultValue.Consumer = {
			$$typeof: REACT_CONSUMER_TYPE,
			_context: defaultValue
		};
		return defaultValue;
	};
	exports.createElement = function(type, config, children) {
		var propName, props = {}, key = null;
		if (null != config) for (propName in void 0 !== config.key && (key = "" + config.key), config) hasOwnProperty.call(config, propName) && "key" !== propName && "__self" !== propName && "__source" !== propName && (props[propName] = config[propName]);
		var childrenLength = arguments.length - 2;
		if (1 === childrenLength) props.children = children;
		else if (1 < childrenLength) {
			for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++) childArray[i] = arguments[i + 2];
			props.children = childArray;
		}
		if (type && type.defaultProps) for (propName in childrenLength = type.defaultProps, childrenLength) void 0 === props[propName] && (props[propName] = childrenLength[propName]);
		return ReactElement(type, key, props);
	};
	exports.createRef = function() {
		return { current: null };
	};
	exports.forwardRef = function(render) {
		return {
			$$typeof: REACT_FORWARD_REF_TYPE,
			render
		};
	};
	exports.isValidElement = isValidElement;
	exports.lazy = function(ctor) {
		return {
			$$typeof: REACT_LAZY_TYPE,
			_payload: {
				_status: -1,
				_result: ctor
			},
			_init: lazyInitializer
		};
	};
	exports.memo = function(type, compare) {
		return {
			$$typeof: REACT_MEMO_TYPE,
			type,
			compare: void 0 === compare ? null : compare
		};
	};
	exports.startTransition = startTransition;
	exports.unstable_useCacheRefresh = function() {
		return ReactSharedInternals.H.useCacheRefresh();
	};
	exports.use = function(usable) {
		return ReactSharedInternals.H.use(usable);
	};
	exports.useActionState = function(action, initialState, permalink) {
		return ReactSharedInternals.H.useActionState(action, initialState, permalink);
	};
	exports.useCallback = function(callback, deps) {
		return ReactSharedInternals.H.useCallback(callback, deps);
	};
	exports.useContext = function(Context) {
		return ReactSharedInternals.H.useContext(Context);
	};
	exports.useDebugValue = function() {};
	exports.useDeferredValue = function(value, initialValue) {
		return ReactSharedInternals.H.useDeferredValue(value, initialValue);
	};
	exports.useEffect = function(create, deps) {
		return ReactSharedInternals.H.useEffect(create, deps);
	};
	exports.useEffectEvent = function(callback) {
		return ReactSharedInternals.H.useEffectEvent(callback);
	};
	exports.useId = function() {
		return ReactSharedInternals.H.useId();
	};
	exports.useImperativeHandle = function(ref, create, deps) {
		return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
	};
	exports.useInsertionEffect = function(create, deps) {
		return ReactSharedInternals.H.useInsertionEffect(create, deps);
	};
	exports.useLayoutEffect = function(create, deps) {
		return ReactSharedInternals.H.useLayoutEffect(create, deps);
	};
	exports.useMemo = function(create, deps) {
		return ReactSharedInternals.H.useMemo(create, deps);
	};
	exports.useOptimistic = function(passthrough, reducer) {
		return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
	};
	exports.useReducer = function(reducer, initialArg, init) {
		return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
	};
	exports.useRef = function(initialValue) {
		return ReactSharedInternals.H.useRef(initialValue);
	};
	exports.useState = function(initialState) {
		return ReactSharedInternals.H.useState(initialState);
	};
	exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
		return ReactSharedInternals.H.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
	};
	exports.useTransition = function() {
		return ReactSharedInternals.H.useTransition();
	};
	exports.version = "19.3.1";
}));
//#endregion
//#region node_modules/react/index.js
var require_react = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_production();
}));
//#endregion
//#region node_modules/lucide-react/dist/esm/shared/src/utils.js
var import_react = /* @__PURE__ */ __toESM(require_react());
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var toKebabCase = (string) => string.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
var toCamelCase = (string) => string.replace(/^([A-Z])|[\s-_]+(\w)/g, (match, p1, p2) => p2 ? p2.toUpperCase() : p1.toLowerCase());
var toPascalCase = (string) => {
	const camelCase = toCamelCase(string);
	return camelCase.charAt(0).toUpperCase() + camelCase.slice(1);
};
var mergeClasses = (...classes) => classes.filter((className, index, array) => {
	return Boolean(className) && className.trim() !== "" && array.indexOf(className) === index;
}).join(" ").trim();
var hasA11yProp = (props) => {
	for (const prop in props) if (prop.startsWith("aria-") || prop === "role" || prop === "title") return true;
};
//#endregion
//#region node_modules/lucide-react/dist/esm/defaultAttributes.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var defaultAttributes = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
};
//#endregion
//#region node_modules/lucide-react/dist/esm/Icon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Icon = (0, import_react.forwardRef)(({ color = "currentColor", size = 24, strokeWidth = 2, absoluteStrokeWidth, className = "", children, iconNode, ...rest }, ref) => (0, import_react.createElement)("svg", {
	ref,
	...defaultAttributes,
	width: size,
	height: size,
	stroke: color,
	strokeWidth: absoluteStrokeWidth ? Number(strokeWidth) * 24 / Number(size) : strokeWidth,
	className: mergeClasses("lucide", className),
	...!children && !hasA11yProp(rest) && { "aria-hidden": "true" },
	...rest
}, [...iconNode.map(([tag, attrs]) => (0, import_react.createElement)(tag, attrs)), ...Array.isArray(children) ? children : [children]]));
//#endregion
//#region node_modules/lucide-react/dist/esm/createLucideIcon.js
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var createLucideIcon = (iconName, iconNode) => {
	const Component = (0, import_react.forwardRef)(({ className, ...props }, ref) => (0, import_react.createElement)(Icon, {
		ref,
		iconNode,
		className: mergeClasses(`lucide-${toKebabCase(toPascalCase(iconName))}`, `lucide-${iconName}`, className),
		...props
	}));
	Component.displayName = toPascalCase(iconName);
	return Component;
};
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var BookMarked = createLucideIcon("book-marked", [["path", {
	d: "M10 2v8l3-3 3 3V2",
	key: "sqw3rj"
}], ["path", {
	d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20",
	key: "k3hazp"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Calculator = createLucideIcon("calculator", [
	["rect", {
		width: "16",
		height: "20",
		x: "4",
		y: "2",
		rx: "2",
		key: "1nb95v"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "6",
		y2: "6",
		key: "x4nwl0"
	}],
	["line", {
		x1: "16",
		x2: "16",
		y1: "14",
		y2: "18",
		key: "wjye3r"
	}],
	["path", {
		d: "M16 10h.01",
		key: "1m94wz"
	}],
	["path", {
		d: "M12 10h.01",
		key: "1nrarc"
	}],
	["path", {
		d: "M8 10h.01",
		key: "19clt8"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronDown = createLucideIcon("chevron-down", [["path", {
	d: "m6 9 6 6 6-6",
	key: "qrunsl"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronUp = createLucideIcon("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleCheck = createLucideIcon("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleQuestionMark = createLucideIcon("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ClipboardList = createLucideIcon("clipboard-list", [
	["rect", {
		width: "8",
		height: "4",
		x: "8",
		y: "2",
		rx: "1",
		ry: "1",
		key: "tgr4d6"
	}],
	["path", {
		d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
		key: "116196"
	}],
	["path", {
		d: "M12 11h4",
		key: "1jrz19"
	}],
	["path", {
		d: "M12 16h4",
		key: "n85exb"
	}],
	["path", {
		d: "M8 11h.01",
		key: "1dfujw"
	}],
	["path", {
		d: "M8 16h.01",
		key: "18s6g9"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Compass = createLucideIcon("compass", [["path", {
	d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",
	key: "9ktpf1"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var FlaskConical = createLucideIcon("flask-conical", [
	["path", {
		d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",
		key: "18mbvz"
	}],
	["path", {
		d: "M6.453 15h11.094",
		key: "3shlmq"
	}],
	["path", {
		d: "M8.5 2h7",
		key: "csnxdl"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var GraduationCap = createLucideIcon("graduation-cap", [
	["path", {
		d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
		key: "j76jl0"
	}],
	["path", {
		d: "M22 10v6",
		key: "1lu8f3"
	}],
	["path", {
		d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5",
		key: "1r8lef"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Layers = createLucideIcon("layers", [
	["path", {
		d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
		key: "zw3jo"
	}],
	["path", {
		d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
		key: "1wduqc"
	}],
	["path", {
		d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
		key: "kqbvx6"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Library = createLucideIcon("library", [
	["path", {
		d: "m16 6 4 14",
		key: "ji33uf"
	}],
	["path", {
		d: "M12 6v14",
		key: "1n7gus"
	}],
	["path", {
		d: "M8 8v12",
		key: "1gg7y9"
	}],
	["path", {
		d: "M4 4v16",
		key: "6qkkli"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Search = createLucideIcon("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ShieldCheck = createLucideIcon("shield-check", [["path", {
	d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
	key: "oel41y"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Target = createLucideIcon("target", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "6",
		key: "1vlfrh"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "2",
		key: "1c9p78"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var TriangleAlert = createLucideIcon("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
//#endregion
//#region node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var require_react_jsx_runtime_production = /* @__PURE__ */ __commonJSMin(((exports) => {
	var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
	var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
	function jsxProd(type, config, maybeKey) {
		var key = null;
		void 0 !== maybeKey && (key = "" + maybeKey);
		void 0 !== config.key && (key = "" + config.key);
		if ("key" in config) {
			maybeKey = {};
			for (var propName in config) "key" !== propName && (maybeKey[propName] = config[propName]);
		} else maybeKey = config;
		config = maybeKey.ref;
		return {
			$$typeof: REACT_ELEMENT_TYPE,
			type,
			key,
			ref: void 0 !== config ? config : null,
			props: maybeKey
		};
	}
	exports.Fragment = REACT_FRAGMENT_TYPE;
	exports.jsx = jsxProd;
	exports.jsxs = jsxProd;
}));
//#endregion
//#region node_modules/react/jsx-runtime.js
var require_jsx_runtime = /* @__PURE__ */ __commonJSMin(((exports, module) => {
	module.exports = require_react_jsx_runtime_production();
}));
//#endregion
//#region src/data/ndeTextbookManifest.ts
var import_jsx_runtime = require_jsx_runtime();
/** Metadata-only shelf; page bodies are loaded by the selected book loader. */
var NDT_TEXTBOOK_MANIFEST = [
	{
		id: "book-ut",
		discipline: "UT",
		colorTheme: {
			primary: "text-sky-400",
			gradient: "from-[#0a1f44] via-[#0d2a5e] to-[#06122b]",
			border: "border-sky-500/40",
			badgeBg: "bg-sky-500/20",
			badgeText: "text-sky-300",
			accent: "border-sky-400"
		},
		titleAr: "المرجع الأكاديمي في فحص الموجات فوق الصوتية (UT)",
		titleEn: "Academic Textbook of Ultrasonic Testing (UT)",
		subtitleAr: "الفيزياء الصوتية، محولات الطاقة، قانون سنيل، ومنحنيات المعايرة DAC وDGS",
		subtitleEn: "Wave Acoustics, Transducers, Snell’s Law, and DAC/DGS Calibration",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 10,
		estimatedHours: 8,
		applicableStandards: [
			"ASME Sec V Art 4",
			"ASME Sec VIII Div 1",
			"AWS D1.1",
			"ISO 17640",
			"API 1104"
		],
		coverSummaryAr: "دراسة هندسية متكاملة لفيزياء الموجات فوق الصوتية، ميكانيكا الموجات الطولية وموجات القص، تصميم محولات الطاقة الكهروضغطية، الفحص بالزاوية لوصلات اللحام، وتوليد شاشات A-Scan وB-Scan وC-Scan.",
		coverSummaryEn: "Comprehensive engineering coverage of acoustic wave physics, shear and longitudinal modes, piezoelectric transducer design, angle beam weld testing, and A/B/C-Scan analysis."
	},
	{
		id: "book-pt",
		discipline: "PT",
		colorTheme: {
			primary: "text-rose-400",
			gradient: "from-[#380e1c] via-[#521327] to-[#200810]",
			border: "border-rose-500/40",
			badgeBg: "bg-rose-500/20",
			badgeText: "text-rose-300",
			accent: "border-rose-400"
		},
		titleAr: "المرجع الأكاديمي في فحص السوائل النافذة (PT)",
		titleEn: "Academic Textbook of Liquid Penetrant Testing (PT)",
		subtitleAr: "الخاصية الشعرية، تصنيف AMS 2644، خطوات المعالجة الستة، وتفسير الدلالات",
		subtitleEn: "Capillary Action, AMS 2644 Classification, 6-Step Processing, and Evaluation",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 6,
		applicableStandards: [
			"ASME Sec V Art 6",
			"ASTM E165",
			"AMS 2644",
			"ISO 3452",
			"AWS D1.1"
		],
		coverSummaryAr: "مرجع كامل لفيزياء التوتر السطحي والخاصية الشعرية، تصنيف عائلات السوائل النافذة، التحكم في زمن المكوث (Dwell Time)، إجراءات الغسيل وإزالة الفائض، وتطبيق المظهر (Developer).",
		coverSummaryEn: "Comprehensive guide covering surface tension physics, capillary wetting, AMS 2644 penetrant families, dwell time control, excess removal protocols, and developer mechanics."
	},
	{
		id: "book-mt",
		discipline: "MT",
		colorTheme: {
			primary: "text-amber-400",
			gradient: "from-[#38260a] via-[#4d340e] to-[#211606]",
			border: "border-amber-500/40",
			badgeBg: "bg-amber-500/20",
			badgeText: "text-amber-300",
			accent: "border-amber-400"
		},
		titleAr: "المرجع الأكاديمي في فحص الجسيمات المغناطيسية (MT)",
		titleEn: "Academic Textbook of Magnetic Particle Testing (MT)",
		subtitleAr: "النظرية المغناطيسية، مجالات التسرب، الحواضن، وإزالة المغنطة المتبقية",
		subtitleEn: "Magnetism, Flux Leakage, Yokes, Coils & Demagnetization",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 6,
		applicableStandards: [
			"ASME Sec V Art 7",
			"ASTM E709",
			"ISO 9934",
			"AWS D1.1",
			"API 1104"
		],
		coverSummaryAr: "دراسة هندسية وفيزيائية لحلقة التخلفية المغناطيسية، خطوط التسرب المغناطيسي (Flux Leakage)، مغنطة التيار المتردد والمستمر، حواضن Yokes، وفحص قوة الرفع 10 lb وإزالة المغنطة.",
		coverSummaryEn: "Engineering handbook covering B-H hysteresis, magnetic flux leakage, AC/DC magnetization modes, electromagnetic yokes, 10 lb dead-weight lift verification, and demagnetization."
	},
	{
		id: "book-rt",
		discipline: "RT",
		colorTheme: {
			primary: "text-emerald-400",
			gradient: "from-[#0b3320] via-[#104a2f] to-[#071f13]",
			border: "border-emerald-500/40",
			badgeBg: "bg-emerald-500/20",
			badgeText: "text-emerald-300",
			accent: "border-emerald-400"
		},
		titleAr: "المرجع الأكاديمي في فحص التصوير الإشعاعي (RT)",
		titleEn: "Academic Textbook of Radiographic Testing (RT)",
		subtitleAr: "فيزياء الأشعة، النظائر المشعة، جودة الصورة IQI، وتفسير الأفلام الصناعية",
		subtitleEn: "Radiation Physics, Radioisotopes, Image Quality Indicators & Film Interpretation",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 8,
		applicableStandards: [
			"ASME Sec V Art 2",
			"ASME Sec VIII",
			"API 1104",
			"ISO 17636",
			"ASTM E1032"
		],
		coverSummaryAr: "تغطية متكاملة لفيزياء الأشعة السينية وأشعة جاما، النظائر المشعة الصناعية (Ir-192, Co-60, Se-75)، قانون التربيع العكسي، الكثافة الضوئية (Density)، واللاتماثل الهندسي (Ug).",
		coverSummaryEn: "Comprehensive treatment of X-ray and gamma radiation physics, industrial isotopes (Ir-192, Co-60, Se-75), inverse square law, film optical density, and geometric unsharpness (Ug)."
	},
	{
		id: "book-et",
		discipline: "ET",
		colorTheme: {
			primary: "text-amber-300",
			gradient: "from-[#2e2609] via-[#45380c] to-[#1c1705]",
			border: "border-amber-400/40",
			badgeBg: "bg-amber-400/20",
			badgeText: "text-amber-200",
			accent: "border-amber-400"
		},
		titleAr: "المرجع الأكاديمي في فحص التيارات الدوامية (ET)",
		titleEn: "Academic Textbook of Eddy Current Testing (ET)",
		subtitleAr: "الحث الكهرومغناطيسي، عمق التغلغل القياسي، ومستوى الممانعة المركبة",
		subtitleEn: "Electromagnetic Induction, Standard Depth of Penetration & Impedance Plane",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 6,
		applicableStandards: [
			"ASME Sec V Art 8",
			"ASTM E243",
			"ASTM E426",
			"ISO 15549",
			"ASME Sec XI"
		],
		coverSummaryAr: "مرجع هندسي متخصص في فيزياء الحث الكهرومغناطيسي، قانون فاراداي ولينز، ظاهرة الظاهرة السطحية، عمق التغلغل القياسي δ، تحليل مستوى الممانعة المركبة، وفحص أنابيب المبادلات الحرارية.",
		coverSummaryEn: "Specialized handbook covering electromagnetic induction, Faraday and Lenz laws, skin depth penetration delta, complex impedance plane phasor analysis, and heat exchanger tubing inspection."
	},
	{
		id: "book-vt",
		discipline: "VT",
		colorTheme: {
			primary: "text-cyan-400",
			gradient: "from-[#07242d] via-[#0b3847] to-[#04151b]",
			border: "border-cyan-500/40",
			badgeBg: "bg-cyan-500/20",
			badgeText: "text-cyan-300",
			accent: "border-cyan-400"
		},
		titleAr: "المرجع الأكاديمي في الفحص البصري والهندسي (VT)",
		titleEn: "Academic Textbook of Visual & Optical Testing (VT)",
		subtitleAr: "البصريات، حدّة الإبصار، أجهزة القياس الميكانيكية، والفحص عن بعد RVI",
		subtitleEn: "Optics, Vision Acuity, Mechanical Weld Gauges, and Remote Visual Inspection (RVI)",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 6,
		applicableStandards: [
			"ASME Sec V Art 9",
			"AWS B1.11",
			"ISO 17637",
			"API 570",
			"AWS D1.1"
		],
		coverSummaryAr: "المرجع التأسيسي الأول لجميع طرق الفحص غير الإتلافي: المبادئ الفيزيائية للضوء والبصريات، شروط الرؤية المباشرة (24 بوصة وزاوية 30°)، أدوات قياس اللحام، والفحص البصري عن بعد بالبوروسكوب والفيديوسكوب.",
		coverSummaryEn: "Foundational textbook covering light and optical principles, direct visual parameters (24 in, 30° minimum angle), precision weld gauges, and Remote Visual Inspection (RVI) with borescopes."
	},
	{
		id: "book-materials",
		discipline: "MATERIALS",
		colorTheme: {
			primary: "text-orange-400",
			gradient: "from-[#381c07] via-[#52290a] to-[#211004]",
			border: "border-orange-500/40",
			badgeBg: "bg-orange-500/20",
			badgeText: "text-orange-300",
			accent: "border-orange-400"
		},
		titleAr: "المرجع الأكاديمي في علم المواد وتشكيل العيوب (Materials & Flaws)",
		titleEn: "Academic Textbook of Materials Science & Flaw Formation",
		subtitleAr: "البنى البلورية، مخطط Fe-C، عيوب السباكة والتشكيل، وآليات تلف API 571",
		subtitleEn: "Crystal Lattices, Fe-C Phase Diagram, Manufacturing Flaws & API 571 Damage",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 8,
		applicableStandards: [
			"API 571",
			"ASME Sec IX",
			"ASTM A370",
			"API 579 FFS",
			"NACE MR0175"
		],
		coverSummaryAr: "مرجع علمي عميق يربط بين البنية المجهرية للمعادن وتكوين العيوب الصناعية: الشبكات البلورية (BCC, FCC, HCP)، مخطط طور الحديد والكربون، عيوب السباكة واللحام، وآليات التآكل والتلف أثناء الخدمة في مصافي النفط.",
		coverSummaryEn: "Definitive engineering textbook connecting metallurgy to NDT flaw formation: crystal lattices, Fe-C equilibrium diagram, casting and welding flaws, and refinery in-service damage mechanisms per API 571."
	},
	{
		id: "book-intro",
		discipline: "INTRO",
		colorTheme: {
			primary: "text-purple-400",
			gradient: "from-[#2c0e3d] via-[#41145a] to-[#170621]",
			border: "border-purple-500/40",
			badgeBg: "bg-purple-500/20",
			badgeText: "text-purple-300",
			accent: "border-purple-400"
		},
		titleAr: "المرجع الأكاديمي في مدخل وفلسفة الاختبارات غير الإتلافية والمعايير العالمية",
		titleEn: "Academic Textbook of NDT Scope, Philosophy & Global Standards",
		subtitleAr: "منظومات التأهيل، الكودات العالمية، ميكانيكا الكسر، وتقييم الصلاحية للخدمة FFS",
		subtitleEn: "Personnel Qualification, Global Codes, Fracture Mechanics & Fitness-for-Service",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 6,
		applicableStandards: [
			"ASNT SNT-TC-1A",
			"ASNT CP-189",
			"ISO 9712",
			"ASME Sec V",
			"API 579 FFS"
		],
		coverSummaryAr: "المدخل الشامل لمهندسي وفاحصي NDT: الفلسفة الهندسية للاختبار والتقييم، الفرق المعياري بين NDT وNDI وNDE، منظومات التأهيل والشهادات الدولية (ASNT وISO 9712)، ومصفوفة اختيار طرق الفحص.",
		coverSummaryEn: "Foundational textbook covering NDT/NDI/NDE philosophy, international qualification frameworks (ASNT SNT-TC-1A, CP-189, ISO 9712), fracture mechanics, and engineering method selection."
	},
	{
		id: "book-paut-tofd",
		discipline: "PAUT_TOFD",
		colorTheme: {
			primary: "text-cyan-400",
			gradient: "from-[#051c38] via-[#092d59] to-[#031326]",
			border: "border-cyan-500/40",
			badgeBg: "bg-cyan-500/20",
			badgeText: "text-cyan-300",
			accent: "border-cyan-400"
		},
		titleAr: "المرجع الأكاديمي في تقنيات الموجات الصوتية المتقدمة (PAUT & TOFD)",
		titleEn: "Academic Textbook of Advanced Ultrasonic Testing (PAUT & TOFD)",
		subtitleAr: "المصفوفات الطورية، قوانين البؤرة وتأخيرات الإطلاق، حيود قمة الشق، وتقدير الارتفاع الشاقولي",
		subtitleEn: "Phased Array Architecture, Focal Delay Laws, Tip Diffraction, & Sizing Algorithms",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 12,
		applicableStandards: [
			"ASME Sec V Art 4",
			"ASME Code Case 2235",
			"ISO 13588",
			"ISO 10863",
			"API 1104 App A"
		],
		coverSummaryAr: "مرجع هندسي شامل لتصميم محولات المصفوفة الطورية، توليد قوانين البؤرة، المسح القطاعي S-Scan والخطي E-Scan، أسس حيود وقت الطيران TOFD، انقلاب الطور الفيزيائي، وتقدير الارتفاع الشاقولي للشروخ.",
		coverSummaryEn: "Comprehensive engineering textbook on phased array transducer design, focal law computation, S-Scan/E-Scan imaging, TOFD tip diffraction physics, phase inversion analysis, and ECA sizing."
	},
	{
		id: "book-welding-codes",
		discipline: "WELDING_CODES",
		colorTheme: {
			primary: "text-orange-400",
			gradient: "from-[#331408] via-[#54210d] to-[#240c04]",
			border: "border-orange-500/40",
			badgeBg: "bg-orange-500/20",
			badgeText: "text-orange-300",
			accent: "border-orange-400"
		},
		titleAr: "المرجع الأكاديمي في تفتيش اللحام ومعايير القبول الهندسية (Welding Quality & Codes)",
		titleEn: "Academic Textbook of Welding Quality & International Acceptance Codes",
		subtitleAr: "عمليات اللحام، عيوب الصهر والتشكيل، ومعايير القبول والرفض وفق ASME Sec VIII و ASME B31.3 و AWS D1.1",
		subtitleEn: "Fusion Welding Processes, Defect Morphologies, & Code Acceptance under ASME & AWS",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 10,
		applicableStandards: [
			"ASME Sec VIII Div 1 UW-51",
			"ASME B31.3 Table 341.3.2",
			"AWS D1.1 Clause 6",
			"ASME Sec IX",
			"API 579-1/ASME FFS-1"
		],
		coverSummaryAr: "دراسة متعمقة لعمليات اللحام الصهري SMAW و GTAW و GMAW و SAW، تصنيف العيوب المستوية الحادة والحجمية، معايير الرفض والقبول في أوعية الضغط وشبكات الأنابيب والمنشآت الإنشائية، وإدارة وثائق WPS/PQR وتقارير NCR.",
		coverSummaryEn: "Comprehensive engineering coverage of fusion welding, defect mechanics, code acceptance thresholds under ASME Section VIII, B31.3, and AWS D1.1, WPS/PQR qualification, and NCR governance."
	},
	{
		id: "book-ae-lt",
		discipline: "AE_LT",
		colorTheme: {
			primary: "text-purple-400",
			gradient: "from-[#1c0833] via-[#331159] to-[#120524]",
			border: "border-purple-500/40",
			badgeBg: "bg-purple-500/20",
			badgeText: "text-purple-300",
			accent: "border-purple-400"
		},
		titleAr: "المرجع الأكاديمي في فحص الانبعاث الصوتي واختبارات التسريب (AE & LT)",
		titleEn: "Academic Textbook of Acoustic Emission & Leak Testing (AE & LT)",
		subtitleAr: "أمواج الإجهاد العابرة، تأثير كايزر وفيليسيتي، تحديد مواقع المصادر TDOA، ومطياف كتلة الهيليوم",
		subtitleEn: "Transient Stress Waves, Kaiser/Felicity Ratios, TDOA Planar Location, & Helium Mass Spectrometry",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 10,
		applicableStandards: [
			"ASME Sec V Art 10 (LT)",
			"ASME Sec V Art 11 & 12 (AE)",
			"ISO 16148",
			"ASTM E1316",
			"ASTM E499"
		],
		coverSummaryAr: "دراسة هندسية متقدمة لفيزياء الانبعاث الصوتي، مراقبة اختبارات الضغط الهيدروستاتيكي، تشخيص الشروخ النشطة عبر نسبة فيليسيتي، وأنظمة كشف التسريب فائقة الدقة باستخدام غاز الهيليوم والتخلخل العالي.",
		coverSummaryEn: "Comprehensive engineering textbook on acoustic emission physics, pressure vessel hydrotest surveillance, active crack diagnosis via Felicity ratio, and high-vacuum helium mass spectrometer leak detection."
	},
	{
		id: "book-api-integrity",
		discipline: "API_INTEGRITY",
		colorTheme: {
			primary: "text-rose-400",
			gradient: "from-[#330d19] via-[#4a1223] to-[#1d070e]",
			border: "border-rose-500/40",
			badgeBg: "bg-rose-500/20",
			badgeText: "text-rose-300",
			accent: "border-rose-400"
		},
		titleAr: "المرجع الهندسي في سلامة المعدات وأكواد API 510/570/653 و FFS",
		titleEn: "API 510/570/653 Integrity, Damage Mechanisms & Fitness-For-Service",
		subtitleAr: "حسابات السماكة الدنيا، العمر المتبقي، آليات التلف API 571، والتفتيش المبني على المخاطر RBI",
		subtitleEn: "Minimum Wall Thickness, Remaining Life, API 571 Damage Mechanisms, RBI & API 579 FFS",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 7,
		applicableStandards: [
			"API 510",
			"API 570",
			"API 653",
			"API RP 571",
			"API RP 580",
			"API 579-1"
		],
		coverSummaryAr: "مرجع تطبيقي شامل لمفتشي API يغطي حسابات السماكة الدنيا t_min والعمر المتبقي، إدارة نقاط مراقبة السماكة CMLs، تشخيص آليات التآكل تحت العزل والتشقق الحراري API 571، وفحوصات الخزانات API 653 وتقييم الصلاحية للخدمة API 579.",
		coverSummaryEn: "Applied integrity reference covering API 510/570 t_min and remaining-life calculations, CML statistical management, API 571 CUI/SCC/HTHA diagnostics, API 653 tank bottom MFL & settlement, API 580 RBI, and API 579 FFS."
	},
	{
		id: "book-coating-qaqc",
		discipline: "COATING_QAQC",
		colorTheme: {
			primary: "text-emerald-400",
			gradient: "from-[#072b20] via-[#0a3c2d] to-[#041812]",
			border: "border-emerald-500/40",
			badgeBg: "bg-emerald-500/20",
			badgeText: "text-emerald-300",
			accent: "border-emerald-400"
		},
		titleAr: "المرجع الهندسي في هندسة الطلاء والحماية من التآكل وضمان الجودة QA/QC",
		titleEn: "Industrial Coatings, Corrosion Protection & QA/QC Engineering",
		subtitleAr: "نقطة الندى ISO 8501-1، سمك الطلاء SSPC-PA 2، فحص NACE SP0188، وخطط الجودة ITP و ISO 17025",
		subtitleEn: "Dew Point, ISO 8501-1 Blast Grades, SSPC-PA 2 DFT, NACE SP0188 Holiday Testing & ITP / ISO 17025 QA/QC",
		edition: "الإصدار التعليمي - 2026",
		authorAr: "المجلس الأكاديمي لهندسة الجودة والتفتيش • إنسكو",
		authorEn: "INSCO Academic Inspection & Quality Board",
		totalPages: 8,
		estimatedHours: 6,
		applicableStandards: [
			"ISO 8501-1",
			"SSPC-PA 2",
			"NACE SP0188",
			"ASTM D4541",
			"EN 10204",
			"ISO/IEC 17025",
			"ISO 9712"
		],
		coverSummaryAr: "دليل متكامل لمتخصصي الطلاء والتآكل ومهندسي الجودة يغطي خلايا التآكل الكهروكيميائية، قياس نقطة الندى وظروف السفع الرملي، حسابات WFT و DFT وإحصاء SSPC-PA 2، فحوصات الالتصاق والفجوات الكهربائية Holiday Testing، إدارة ITP وسجلات EN 10204 والاعتماد المخبري ISO 17025.",
		coverSummaryEn: "Complete engineering manual spanning electrochemical corrosion cells, dew-point & ISO 8501-1 surface prep, WFT/DFT & SSPC-PA 2 statistics, ASTM D4541 adhesion & NACE SP0188 holiday testing, ITP hold points, EN 10204 traceability, and ISO/IEC 17025 metrology & POD."
	}
];
//#endregion
//#region src/data/academicEnrichment/coreMethods.ts
var CORE_METHOD_ENRICHMENTS = {
	"book-ut": {
		bookId: "book-ut",
		priorityTier: 1,
		auditGapLabelAr: "أولوية قصوى · توسعة علمية شاملة للموجات فوق الصوتية",
		auditGapLabelEn: "Priority 1 · Major academic expansion needed",
		targetStudyHours: 32,
		learningObjectivesAr: [
			"اشتقاق وتطبيق معادلات انتشار الموجات، التوهين الصوتي، المجال القريب، وزاوية انتشار الحزمة.",
			"التمييز هندسياً بين المجسات أحادية وثنائية البلورة، والفحص بالتلامس والغمر، وتقنيتي النبض والصدى والنفاذ.",
			"تحليل شاشات A-Scan وB-Scan وC-Scan وتطبيق منحنيات المعايرة DAC وTCG وDGS في تحديد موقع العيب وحجمه.",
			"التمييز بين العيوب الحقيقية والانعكاسات الهندسية والإشارات الكاذبة وإعداد تقرير فحص UT موثق."
		],
		learningObjectivesEn: [
			"Derive and apply governing wave propagation, acoustic attenuation, near-field, and beam-spread equations.",
			"Differentiate single/dual-crystal probes, contact vs. immersion testing, and pulse-echo vs. through-transmission modes.",
			"Analyze A-, B-, and C-Scan presentations and construct DAC, TCG, and DGS evaluation curves.",
			"Separate relevant flaws from weld-geometry echoes and spurious signals, and author defensible UT reports."
		],
		deepTopics: [
			{
				id: "ut-math",
				titleAr: "المعادلات الرياضية لانتشار الموجات في الأوساط",
				titleEn: "Wave Propagation Equations Across Media",
				priority: "core",
				summaryAr: "تعتمد سرعة الموجة الطولية على معامل المرونة (E) ونسبة بواسون (ν) والكثافة (ρ)، بينما تعتمد موجة القص على معامل القص (G).",
				summaryEn: "Longitudinal velocity depends on Young’s modulus, Poisson’s ratio, and density; shear velocity depends only on shear modulus and density.",
				formulaLatex: "V_L = \\sqrt{\\frac{E(1-\\nu)}{\\rho(1+\\nu)(1-2\\nu)}}, \\quad V_S = \\sqrt{\\frac{G}{\\rho}}"
			},
			{
				id: "ut-atten",
				titleAr: "التوهين الصوتي (Acoustic Attenuation) وأنواعه",
				titleEn: "Acoustic Attenuation Mechanisms",
				priority: "core",
				summaryAr: "ينتج فقدان الطاقة الصوتية عن ثلاثة عوامل: الامتصاص الحراري، التشتت عند حدود الحبيبات (خصوصاً في الأوستنيت)، وانتشار الحزمة الهندسي.",
				summaryEn: "Energy drops due to absorption (heat), grain-boundary scattering (critical in coarse austenitic steels), and geometric beam divergence.",
				formulaLatex: "A = A_0 e^{-\\alpha x} \\quad (\\text{dB loss} \\approx 8.686\\,\\alpha x)"
			},
			{
				id: "ut-nf",
				titleAr: "المجال القريب والبعيد (Near Field & Far Field)",
				titleEn: "Near Field (Fresnel) & Far Field (Fraunhofer)",
				priority: "core",
				summaryAr: "يتذبذب ضغط الصوت داخل المجال القريب (N) بسبب التداخل البناء والهدام، مما يصعّب تقييم السعة بدقة قبل مسافة N.",
				summaryEn: "Pressure oscillates strongly within the Fresnel zone (N); reliable amplitude sizing begins in the smooth Far Field beyond N.",
				formulaLatex: "N = \\frac{D^2 f}{4V} = \\frac{D^2}{4\\lambda}"
			},
			{
				id: "ut-spread",
				titleAr: "انتشار الحزمة (Beam Spread) وحساب الزاوية",
				titleEn: "Beam Spread Angle Calculations",
				priority: "core",
				summaryAr: "تتباعد الحزمة في المجال البعيد بزاوية تزداد مع زيادة الطول الموجي وتقل مع زيادة قطر البلورة.",
				summaryEn: "In the far field, beam divergence rises with wavelength (lower frequency) and decreases with larger transducer diameter.",
				formulaLatex: "\\sin\\gamma_{-6\\text{dB}} = 0.514\\frac{\\lambda}{D}, \\quad \\sin\\gamma_{0} = 1.22\\frac{\\lambda}{D}"
			},
			{
				id: "ut-probes",
				titleAr: "المجسات Single / Dual Crystal والتخميد (Damping)",
				titleEn: "Single/Dual Crystal Probes & Backing Damping",
				priority: "core",
				summaryAr: "المجسات مزدوجة البلورة (TR) تقلل المنطقة الميتة وتتفوق في قياس التآكل؛ بينما يزيد التخميد الخلفي من الدقة المحورية (عرض النبضة القصير).",
				summaryEn: "Dual-element probes minimize dead zone for thin-wall corrosion; high backing damping yields broadband short pulses and sharper axial resolution."
			},
			{
				id: "ut-contact",
				titleAr: "المقارنة التفصيلية: Contact vs. Immersion Testing",
				titleEn: "Contact vs. Immersion Testing",
				priority: "applied",
				summaryAr: "الفحص بالتلامس مرن ميدانياً لكنه يتأثر بخشونة السطح وتغير طبقة الكوبلانت، بينما يضمن الغمر في الماء اقتراناً ثابتاً ومناسباً للأتمتة والمسح الآلي.",
				summaryEn: "Contact testing offers field portability; immersion uses a constant water path for repeatable coupling, high-frequency focusing, and automated C-scans."
			},
			{
				id: "ut-modes",
				titleAr: "طرق الفحص: Pulse-Echo وThrough-Transmission",
				titleEn: "Pulse-Echo vs. Through-Transmission",
				priority: "core",
				summaryAr: "النبض والصدى يعمل من جانب واحد ويعطي عمق العيب، بينما النفاذ يحتاج مسبارين متقابلين ولا يقيس العمق مباشرة لكنه ممتاز للمواد عالية التوهين.",
				summaryEn: "Pulse-echo requires one-sided access and gives flaw depth; through-transmission needs dual access without direct depth readout but handles high attenuation."
			},
			{
				id: "ut-scans",
				titleAr: "تحليل شاشات A-Scan وB-Scan وC-Scan",
				titleEn: "Analytical A-Scan, B-Scan & C-Scan Views",
				priority: "core",
				summaryAr: "شاشة A-Scan تعرض السعة مقابل الزمن/المسافة؛ B-Scan تعرض مقطعاً جانبياً للعمق مقابل موقع المسح؛ C-Scan تقدم خريطة مسقط علوي لتوزيع العيوب.",
				summaryEn: "A-Scan plots amplitude vs. transit time; B-Scan renders a cross-sectional depth view; C-Scan maps plan-view flaw distribution or remaining thickness."
			},
			{
				id: "ut-blocks",
				titleAr: "كتل المعايرة (IIW V1, V2, ASME Basic Block)",
				titleEn: "Calibration Blocks & Functions",
				priority: "applied",
				summaryAr: "تُستخدم IIW V1/V2 لضبط المدى الزمني ونقطة الخروج وزاوية الشعاع الحقيقية؛ بينما تُستخدم كتل ASME ذات الثقوب الجانبية (SDH) لبناء منحنى DAC.",
				summaryEn: "IIW V1/V2 verify index point, beam angle, and range; ASME basic calibration blocks with SDHs establish reference sensitivity and DAC/TCG curves."
			},
			{
				id: "ut-dac",
				titleAr: "منحنيات DAC وTCG وDGS مع أمثلة حسابية",
				titleEn: "DAC, TCG & DGS Sizing Curves",
				priority: "core",
				summaryAr: "يعوّض DAC انخفاض السعة مع العمق برسم منحنى مرجعي؛ ويثبت TCG القمم أفقياً عند 80% FSH؛ بينما يقارن DGS العيب بعاكس دائري مكافئ (FBH).",
				summaryEn: "DAC maps amplitude falloff with distance; TCG electronically flattens reference echoes to equal screen height; DGS predicts equivalent flat-bottom hole size."
			},
			{
				id: "ut-sizing",
				titleAr: "تقييم حجم العيب وموقعه (6 dB & 20 dB Drop)",
				titleEn: "Flaw Location & Sizing Techniques",
				priority: "applied",
				summaryAr: "يُحسب العمق والمسافة السطحية من مسار الصوت وزاوية الانكسار، وتُقدّر أطوال العيوب الممتدة بطريقة الهبوط 6 dB عند الحواف.",
				summaryEn: "Sound-path trigonometry locates flaw depth and surface distance; 6 dB drop maps lateral defect length exceeding beam width."
			},
			{
				id: "ut-geom",
				titleAr: "صدى هندسة اللحام وتأثيره على الإشارة",
				titleEn: "Weld Geometry Indications",
				priority: "applied",
				summaryAr: "يتسبب التاج (Cap) وبروز الجذر (Root Reinforcement) والانحراف (Hi-Lo) في أصداء قوية قد يُشتبه بأنها شروخ إن لم يُرسم مسار الشعاع على مخطط المقطع.",
				summaryEn: "Weld crown, root penetration bead, and Hi-Lo produce strong echoes often misread as cracks without plotting sound-path cross-sections."
			},
			{
				id: "ut-spurious",
				titleAr: "أسباب الإشارات الكاذبة وتقييمها",
				titleEn: "Spurious & Non-Relevant Echo Evaluation",
				priority: "applied",
				summaryAr: "تشمل الإشارات الكاذبة انعكاسات الإسفين الداخلية، تحوّل النمط عند الحواف، والصدى الشبحي (Wrap-around Ghost Echoes) عند PRF مرتفع.",
				summaryEn: "Spurious echoes arise from wedge reverberation, mode conversion at corners, and wrap-around echoes when pulse repetition frequency is too high."
			},
			{
				id: "ut-report",
				titleAr: "كتابة تقارير فحص UT وتوثيق النتائج",
				titleEn: "UT Inspection Reporting & Traceability",
				priority: "applied",
				summaryAr: "يجب أن يوثق التقرير بيانات الجهاز والمسبار وكتلة المعايرة وسائل التلامس وزاوية المسح والـ dB وخريطة العيب وحالته مقارنة بمعيار القبول.",
				summaryEn: "Defensible UT reports log instrument/probe serials, block ID, couplant, gain settings, scan angles, flaw coordinates, and code disposition."
			}
		],
		equations: [{
			titleAr: "المجال القريب وانتشار الحزمة",
			titleEn: "Near-Field Length & Half Beam Spread",
			latex: "N = \\frac{D^2 f}{4V}, \\qquad \\sin\\gamma_{-6\\text{dB}} = 0.514\\frac{\\lambda}{D}",
			assumptionsAr: "لمحول دائري غير بؤري يشع في وسط متجانس ومستوي.",
			assumptionsEn: "Valid for a circular, flat, non-focused piston transducer in a homogeneous isotropic medium.",
			symbols: [
				{
					symbol: "N",
					meaningAr: "طول المجال القريب",
					meaningEn: "Near-field length",
					unit: "m / mm"
				},
				{
					symbol: "D",
					meaningAr: "قطر البلورة الفعال",
					meaningEn: "Effective element diameter",
					unit: "m / mm"
				},
				{
					symbol: "f",
					meaningAr: "تردد المسبار",
					meaningEn: "Probe frequency",
					unit: "Hz"
				},
				{
					symbol: "V",
					meaningAr: "سرعة الصوت بالوسط",
					meaningEn: "Acoustic velocity",
					unit: "m/s"
				},
				{
					symbol: "γ",
					meaningAr: "نصف زاوية انتشار الحزمة",
					meaningEn: "Half beam-spread angle",
					unit: "deg"
				}
			]
		}, {
			titleAr: "مسار الصوت وحساب موقع العيب بالزاوية",
			titleEn: "Angle-Beam Skip Distance & Flaw Coordinates",
			latex: "SD = 2T\\tan\\theta, \\qquad D_{\\text{flaw}} = \\begin{cases} S\\cos\\theta & S \\le \\frac{T}{\\cos\\theta} \\\\ 2T - S\\cos\\theta & \\frac{T}{\\cos\\theta} < S \\le \\frac{2T}{\\cos\\theta} \\end{cases}",
			assumptionsAr: "صفيحة مسطحة متوازية السطحين بسماكة ثابتة T دون انحناء كبير.",
			assumptionsEn: "Flat parallel-walled plate of uniform thickness T (curvature corrections required for small-diameter pipes).",
			symbols: [
				{
					symbol: "SD",
					meaningAr: "مسافة القفزة الكاملة",
					meaningEn: "Full skip distance",
					unit: "mm"
				},
				{
					symbol: "T",
					meaningAr: "سماكة الجدار",
					meaningEn: "Wall thickness",
					unit: "mm"
				},
				{
					symbol: "θ",
					meaningAr: "زاوية الانكسار الفعلية",
					meaningEn: "Refracted beam angle",
					unit: "deg"
				},
				{
					symbol: "S",
					meaningAr: "مسار الصوت المقروء",
					meaningEn: "Sound path distance",
					unit: "mm"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب المجال القريب ونصف زاوية انتشار حزمة لمسبار 5 MHz",
			titleEn: "Near-Field & −6 dB Beam Spread Calculation",
			problemAr: "مسبار طولي بقطر 12.7 mm وتردد 5 MHz يفحص فولاذاً كربونياً (V = 5920 m/s). احسب طول المجال القريب N ونصف زاوية الانتشار عند −6 dB.",
			problemEn: "A 12.7 mm diameter, 5 MHz straight-beam probe tests carbon steel (V = 5920 m/s). Find near-field length N and −6 dB half beam spread.",
			stepsAr: [
				"الطول الموجي: λ = V / f = 5920 / (5 × 10⁶) = 0.001184 m = 1.184 mm.",
				"المجال القريب: N = D² / (4λ) = (12.7)² / (4 × 1.184) = 161.29 / 4.736 = 34.06 mm.",
				"نصف زاوية الانتشار (−6 dB): sin(γ) = 0.514 × (1.184 / 12.7) = 0.0479 ⇒ γ = 2.75°."
			],
			stepsEn: [
				"Wavelength: λ = 5920 / (5 × 10⁶) = 1.184 mm.",
				"Near field: N = 12.7² / (4 × 1.184) = 34.06 mm.",
				"Half beam spread (−6 dB): sin(γ) = 0.514 × 1.184 / 12.7 = 0.0479 → γ = 2.75°."
			],
			resultAr: "N ≈ 34.1 mm، γ ≈ 2.75° (لا يُعتمد على تقييم السعة بدقة قبل عمق ~34 mm).",
			resultEn: "N ≈ 34.1 mm, γ ≈ 2.75° (amplitude sizing is unreliable shallower than ~34 mm)."
		}, {
			titleAr: "تحديد موقع عيب في لحام لوح 20 mm بزاوية 60°",
			titleEn: "Angle-Beam Weld Flaw Location",
			problemAr: "يُفحص لحام بسماكة T = 20 mm بمسبار 60°. ظهر صدى عند مسار صوت S = 52 mm. حدد الساق (Leg) وعمق العيب والمسافة السطحية.",
			problemEn: "A 20 mm butt weld is scanned with a 60° shear probe. An indication appears at S = 52 mm. Find leg, depth, and surface projection.",
			stepsAr: [
				"نصف القفزة = T / cos(60°) = 20 / 0.5 = 40.0 mm؛ القفزة الكاملة = 80.0 mm.",
				"بما أن 40 < 52 ≤ 80 فإن الصدى في الساق الثانية (Second Leg).",
				"العمق من السطح العلوي: d = 2T − S cos(60°) = 40 − (52 × 0.5) = 14.0 mm.",
				"المسافة السطحية من نقطة الخروج: P = S sin(60°) = 52 × 0.866 = 45.0 mm."
			],
			stepsEn: [
				"Half-skip path = T / cos(60°) = 40.0 mm; full-skip path = 80.0 mm.",
				"Since 40 < 52 ≤ 80, the echo lies in the 2nd leg.",
				"Depth from scanning surface: d = 2(20) − 52(0.5) = 14.0 mm.",
				"Surface distance from index point: P = 52 × 0.866 = 45.0 mm."
			],
			resultAr: "الساق الثانية · عمق 14.0 mm · مسافة سطحية 45.0 mm من نقطة الخروج.",
			resultEn: "2nd leg · Depth 14.0 mm · Surface projection 45.0 mm from probe index."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "احسب الطول الموجي لموجة قص ترددها 2.25 MHz في الفولاذ الكربوني (V = 3240 m/s).",
				promptEn: "Calculate shear-wave wavelength at 2.25 MHz in carbon steel (V = 3240 m/s).",
				hintAr: "استخدم λ = V / f مع توحيد الوحدات.",
				hintEn: "Apply λ = V / f in consistent SI units.",
				solutionAr: "λ = 3240 / 2.25×10⁶ = 0.00144 m = 1.44 mm.",
				solutionEn: "λ = 3240 / 2.25×10⁶ = 1.44 mm."
			},
			{
				level: "intermediate",
				promptAr: "ما هي مسافة القفزة الكاملة لزاوية 45° في لوح فولاذي سماكته 25 mm؟",
				promptEn: "Find full skip distance for a 45° probe on a 25 mm steel plate.",
				hintAr: "SD = 2T tan(θ).",
				hintEn: "Use SD = 2T tan(θ).",
				solutionAr: "SD = 2 × 25 × tan(45°) = 50.0 mm.",
				solutionEn: "SD = 2 × 25 × 1 = 50.0 mm."
			},
			{
				level: "advanced",
				promptAr: "إذا كان معامل التوهين في صب خشن 0.06 Np/cm، فكم ديسيبل يُفقد في مسار ذهاب وإياب سماكته 20 cm (إجمالي 40 cm)؟",
				promptEn: "If α = 0.06 Np/cm, how many dB are lost over a 40 cm round-trip path?",
				hintAr: "1 Np ≈ 8.686 dB.",
				hintEn: "Convert using 8.686 dB/Np.",
				solutionAr: "Loss = 8.686 × 0.06 × 40 ≈ 20.8 dB.",
				solutionEn: "Loss = 8.686 × 0.06 × 40 ≈ 20.8 dB."
			}
		],
		labProtocol: {
			titleAr: "تجربة معملية: معايرة IIW V1 وبناء منحنى DAC لوصلات اللحام",
			titleEn: "Lab Protocol: IIW V1 Verification & DAC Curve Construction",
			objectiveAr: "تحديد نقطة خروج الشعاع، التحقق من زاوية 60°، وبناء منحنى DAC على 3 ثقوب SDH.",
			objectiveEn: "Verify probe index, refracted angle (60°), and build a 3-point SDH DAC curve.",
			equipmentAr: [
				"جهاز UT رقمي A-Scan",
				"مسبار زاوية 60° (4 MHz)",
				"كتلة IIW V1",
				"كتلة معايرة أساسية بثلاثة SDH",
				"جل اقتران"
			],
			equipmentEn: [
				"Digital A-Scan flaw detector",
				"60° 4 MHz angle probe",
				"IIW V1 block",
				"Basic calibration block (3 SDHs)",
				"Couplant gel"
			],
			stepsAr: [
				"ضع المسبار فوق قوس 100 mm في كتلة V1 وحركه لتعظيم الصدى ثم علّم نقطة الخروج على الإسفين.",
				"وجّه المسبار نحو ثقب 50 mm واقرأ الزاوية الفعلية؛ يجب أن تكون ضمن ±2° من الزاوية الاسمية.",
				"سجل قمم الثقوب الجانبية عند ¼T و½T و¾T بزيادة 80% FSH لأعلى قمة وارسم منحنى DAC.",
				"امسح اللحام وأضف تعويض انتقال السطح (Transfer Correction) قبل تقييم العيوب."
			],
			stepsEn: [
				"Maximize the 100 mm radius echo on IIW V1 and mark the actual beam index on the wedge.",
				"Maximize the 50 mm Perspex/hole target and confirm actual angle within ±2° of nominal.",
				"Capture peak echoes from 1/4T, 1/2T, and 3/4T SDHs (starting at 80% FSH) to draw DAC.",
				"Perform transfer-loss correction against the test plate surface before scanning welds."
			],
			interpretationAr: "قارن أي صدى يتجاوز مستوى المرجع (مثال: 20% أو 50% أو 100% DAC حسب الكود) مع مخطط المقطع للتمييز بين العيب الحقيقي وبروز الجذر.",
			interpretationEn: "Compare echoes against applicable recording/evaluation thresholds (% DAC) while plotting beam path to separate real flaws from root/crown geometry.",
			acceptanceNoteAr: "تختلف حدود القبول والرفض باختلاف الكود والإصدار (ASME VIII vs. AWS D1.1) — راجع مواصفة المشروع المعتمدة.",
			acceptanceNoteEn: "Acceptance limits vary by governing code edition (e.g., ASME VIII vs. AWS D1.1). Verify the contract specification."
		},
		standardsScope: [
			{
				code: "ASME Sec V Art 4",
				scopeAr: "منهجية فحص اللحام بالموجات فوق الصوتية ومعايرة الكتل.",
				scopeEn: "UT methodology, calibration blocks, and DAC requirements for welds.",
				editionNoteAr: "راجع إصدار BPVC المعتمد في العقد.",
				editionNoteEn: "Verify contractual BPVC edition."
			},
			{
				code: "AWS D1.1",
				scopeAr: "فحص ومعايير قبول لحامات المنشآت الفولاذية باستخدام تصنيف A/B/C/D.",
				scopeEn: "Structural steel weld UT procedure and dB rating acceptance tables.",
				editionNoteAr: "لا تخلط بين جداول التحميل الساكن والدوري.",
				editionNoteEn: "Distinguish statically vs. cyclically loaded tables."
			},
			{
				code: "ISO 17640",
				scopeAr: "مستويات الفحص UT للحامات الانصهارية وتقنيات المسح.",
				scopeEn: "UT testing levels (A–D) and scanning rules for fusion-welded joints.",
				editionNoteAr: "تُربط بمستويات القبول في ISO 11666.",
				editionNoteEn: "Paired with ISO 11666 acceptance levels."
			}
		],
		references: [
			{
				title: "ASNT Nondestructive Testing Handbook, Vol. 7: Ultrasonic Testing",
				authorOrBody: "ASNT",
				relevanceAr: "مرجع شامل لنظرية الصوت والمجسات والمعايرة.",
				relevanceEn: "Authoritative reference on acoustics, probes, and calibration."
			},
			{
				title: "ASM Handbook, Vol. 17: Nondestructive Evaluation & Quality Control",
				authorOrBody: "ASM International",
				relevanceAr: "تطبيقات الفحص الصناعي وتحليل العيوب.",
				relevanceEn: "Industrial evaluation methods and flaw interpretation."
			},
			{
				title: "Handbook of Nondestructive Evaluation",
				authorOrBody: "Charles J. Hellier",
				relevanceAr: "أمثلة حسابية وتغطية متكاملة لطرق الفحص.",
				relevanceEn: "Worked engineering fundamentals across NDT methods."
			},
			{
				title: "Practical Non-Destructive Testing",
				authorOrBody: "Baldev Raj et al.",
				relevanceAr: "تطبيقات عملية ومعملية لمهندسي الفحص.",
				relevanceEn: "Industrial case studies and laboratory practices."
			}
		],
		glossary: [
			{
				termEn: "Acoustic Impedance (Z)",
				termAr: "المقاومة الصوتية النوعية",
				definitionAr: "حاصل ضرب كثافة المادة في سرعة الصوت (ρ×V)، وتحدد مقدار الانعكاس عند الحدود.",
				definitionEn: "Product of density and wave velocity (ρV); governs reflection at interfaces."
			},
			{
				termEn: "Near Field (Fresnel Zone)",
				termAr: "المجال القريب",
				definitionAr: "المنطقة القريبة من البلورة حيث تتذبذب شدة الضغط الصوتي نتيجة التداخل.",
				definitionEn: "Region close to the transducer characterized by pressure interference maxima/minima."
			},
			{
				termEn: "DAC Curve",
				termAr: "منحنى المسافة والسعة",
				definitionAr: "منحنى يربط قمم عواكس مرجعية متماثلة عند أعماق مختلفة لتعويض التوهين والانتشار.",
				definitionEn: "Curve connecting equal-reflector amplitudes at varying depths to compensate attenuation and spread."
			},
			{
				termEn: "Transfer Correction",
				termAr: "تعويض الانتقال",
				definitionAr: "فرق الديسيبل بين سطح كتلة المعايرة وسطح قطعة الفحص بسبب الخشونة أو التوهين.",
				definitionEn: "Gain adjustment accounting for surface roughness and attenuation differences vs. the calibration block."
			}
		],
		capstoneProject: {
			titleAr: "مشروع تخرج: خطة فحص UT كاملة لوصلة وعاء ضغط بسماكة 32 mm",
			titleEn: "Capstone: Full UT Scan Plan for a 32 mm Pressure-Vessel Butt Weld",
			briefAr: "صمم خطة فحص UT متكاملة لوصلة طولية بسماكة 32 mm تشمل اختيار الزوايا (45°/60°/70°)، حساب مسافات القفزة، تحديد حجم كتلة المعايرة، وبناء نموذج تقرير فحص مع تحليل عيب افتراضي.",
			briefEn: "Develop a complete UT procedure sheet for a 32 mm longitudinal weld covering probe selection, skip calculations, SDH block sizing, transfer correction, and defect evaluation report.",
			deliverablesAr: [
				"جدول حسابات المجال القريب وزوايا الانتشار",
				"رسم مسقط مقطعي لمسار الصوت (Beam Plot)",
				"نموذج منحنى DAC افتراضي",
				"تقرير فحص وتقييم عيب نهائي"
			],
			deliverablesEn: [
				"Near-field & beam-spread calculation sheet",
				"Scaled weld cross-section beam plot",
				"Simulated DAC curve worksheet",
				"Signed-format inspection & evaluation report"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "عند مضاعفة قطر البلورة مع ثبات التردد والمادة، فإن طول المجال القريب N:",
				promptEn: "Doubling transducer diameter at constant frequency and material makes near-field length N:",
				optionsAr: [
					"ينخفض إلى النصف",
					"يزداد إلى الضعف",
					"يزداد أربع مرات",
					"يبقى ثابتاً"
				],
				optionsEn: [
					"Halved",
					"Doubled",
					"Quadrupled",
					"Unchanged"
				],
				correctIndex: 2,
				answerAr: "يزداد أربع مرات لأن N يتناسب طردياً مع D².",
				answerEn: "Quadrupled, because N is proportional to D²."
			},
			{
				type: "numeric",
				promptAr: "احسب نصف مسافة القفزة لمسبار 60° على لوح سماكته 18 mm.",
				promptEn: "Compute half skip distance for a 60° probe on an 18 mm plate.",
				answerAr: "18 × tan(60°) = 31.2 mm.",
				answerEn: "18 × tan(60°) = 31.2 mm."
			},
			{
				type: "essay",
				promptAr: "اشرح الفرق العملي بين DAC وTCG ومتى يُفضّل استخدام كل منهما ميدانياً.",
				promptEn: "Compare DAC and TCG and explain when each is preferred during weld scanning.",
				answerAr: "يرسم DAC منحنى هابطاً يعوض المسافة بيانياً بينما يرفع TCG الكسب إلكترونياً لتصبح القمم المرجعية عند نفس الارتفاع (80% FSH) مما يسهّل الفحص في الأعماق الكبيرة دون قراءات متدنية جداً.",
				answerEn: "DAC plots a falling reference curve on screen; TCG electronically boosts gain with depth to keep equal reflectors at constant height (e.g., 80% FSH), improving readability at long sound paths."
			}
		],
		technicalReviewNoteAr: "ملاحظة فنية: راجع سرعة الصوت الفعلية للخامة المستخدمة وإصدار الكود التعاقدي ومعايرة الجهاز قبل أي تقييم ميداني.",
		technicalReviewNoteEn: "Technical review note: verify actual material velocity, contractual code edition, and current calibration before field disposition."
	},
	"book-pt": {
		bookId: "book-pt",
		priorityTier: 1,
		auditGapLabelAr: "أولوية قصوى · يحتاج توسعة معملية وتفسير دلالات",
		auditGapLabelEn: "Priority 1 · Needs process & interpretation expansion",
		targetStudyHours: 18,
		learningObjectivesAr: [
			"تصنيف أنظمة PT حسب طريقة الإزالة (A/B/C/D) وحسب نوع الصبغة (مرئي/فلوري).",
			"التحكم في متغيرات العملية: التنظيف المسبق، زمن التشرب، درجة الحرارة، الإزالة، والمظهر.",
			"تمييز الدلالات الحقيقية من غير الحقيقية والكاذبة وتطبيق معايير القبول."
		],
		learningObjectivesEn: [
			"Classify PT systems by removal method (A/B/C/D) and dye type (visible/fluorescent).",
			"Control process variables: pre-cleaning, dwell time, temperature, removal, and developer.",
			"Separate relevant, non-relevant, and false indications against acceptance criteria."
		],
		deepTopics: [
			{
				id: "pt-rem",
				titleAr: "تصنيف السوائل حسب طريقة الإزالة (Methods A–D)",
				titleEn: "Removal Method Classification (A–D)",
				priority: "core",
				summaryAr: "Method A: قابل للغسل بالماء؛ Method B: مستحلب بعدي محب للزيت؛ Method C: مزال بالمذيب؛ Method D: مستحلب بعدي محب للماء.",
				summaryEn: "A: Water-washable; B: Lipophilic post-emulsifiable; C: Solvent-removable; D: Hydrophilic post-emulsifiable."
			},
			{
				id: "pt-ww-pe-sr",
				titleAr: "Water Washable vs. Post Emulsifiable vs. Solvent Removable",
				titleEn: "System Selection Trade-offs",
				priority: "core",
				summaryAr: "الأنظمة المستحلبة بعدياً تمنح أعلى حساسية وتحكم في الغسيل للعيوب الدقيقة، بينما يُعد المذيب مثالياً للفحص الموضعي الميداني.",
				summaryEn: "Post-emulsifiable systems maximize sensitivity and wash control for tight cracks; solvent-removable excels in portable spot checks."
			},
			{
				id: "pt-vis-flu",
				titleAr: "Visible (Type II) vs. Fluorescent (Type I)",
				titleEn: "Visible vs. Fluorescent Penetrants",
				priority: "core",
				summaryAr: "السائل الفلوري (تحت UV-A بطول موجي 365 nm) يوفر تبايناً وحساسية أعلى بكثير من الصبغة الحمراء المرئية.",
				summaryEn: "Fluorescent dye under 365 nm UV-A yields dramatically higher visual contrast and sensitivity than visible red dye."
			},
			{
				id: "pt-dev",
				titleAr: "أنواع المطورات (Developers) ووظيفتها",
				titleEn: "Developer Forms (a–e)",
				priority: "core",
				summaryAr: "المطور الجاف (a)، المائي الذائب (b)، المعلق المائي (c)، غير المائي الرطب (d) وهو الأكثر حساسية للفحص الموضعي.",
				summaryEn: "Dry powder, water-soluble, water-suspendable, and non-aqueous wet developer (highest capillary bleed-out sensitivity)."
			},
			{
				id: "pt-temp",
				titleAr: "تأثير درجة الحرارة على الفحص",
				titleEn: "Temperature Limits & Viscosity Effects",
				priority: "core",
				summaryAr: "البرودة تزيد اللزوجة وتبطئ التغلغل؛ الحرارة الزائدة تسبب تبخر الصبغة وجفافها (النطاق القياسي عادة 5–52°C وفق ASME V Art. 6).",
				summaryEn: "Low temperature raises viscosity and slows entry; high heat evaporates dye (standard range typically 5–52°C; non-standard requires qualification)."
			},
			{
				id: "pt-dwell",
				titleAr: "زمن الاختراق (Dwell) وزمن ظهور الدلالة",
				titleEn: "Penetrant Dwell & Development Time",
				priority: "applied",
				summaryAr: "يتوقف زمن التشرب على ضيق الشق ودرجة الحرارة، وغالباً يُقاس زمن الإظهار من لحظة جفاف طبقة المطور.",
				summaryEn: "Dwell time scales with flaw tightness and temperature; development timer begins once wet developer dries."
			},
			{
				id: "pt-clean",
				titleAr: "تجهيز وتنظيف السطح (Pre-cleaning)",
				titleEn: "Surface Cleaning & Preparation",
				priority: "applied",
				summaryAr: "يمنع التجليخ العنيف أو القذف الرملي العشوائي الفحص لأنّه يغلق فتحات الشروخ ميكانيكياً (Smearing).",
				summaryEn: "Aggressive grinding or grit blasting can smear metal over crack mouths; chemical cleaning is preferred."
			},
			{
				id: "pt-contam",
				titleAr: "التلوث والـ Background Fluorescence",
				titleEn: "Contamination & Background Fluorescence",
				priority: "applied",
				summaryAr: "الماء والأحماض وبقايا المنظفات تتلف السوائل؛ وتُقلل الفلورة الخلفية المفرطة قدرة المفتش على رؤية الشروخ الضعيفة.",
				summaryEn: "Residual oil, acids, or excess background fluorescence mask weak crack indications; halogen/sulfur limits apply on austenitic SS/Ni."
			},
			{
				id: "pt-ind",
				titleAr: "أنواع الدلالات: Relevant / Non-relevant / False",
				titleEn: "Relevant, Non-Relevant & False Indications",
				priority: "core",
				summaryAr: "الدلالة الحقيقية ناتجة عن عدم استمرارية؛ غير الحقيقية عن هندسة التصميم (كخيط مسمار)؛ الكاذبة عن سوء التنظيف أو تلوث اليدين.",
				summaryEn: "Relevant = real flaw; Non-relevant = design geometry (press-fit/thread); False = poor wash or contaminated handling."
			},
			{
				id: "pt-interp",
				titleAr: "تفسير صور العيوب الحقيقية",
				titleEn: "Flaw Signature Interpretation",
				priority: "applied",
				summaryAr: "الشق يعطي خطاً حاداً ومتعرجاً؛ المسامية تعطي نقاطاً دائرية متجمعة؛ نقص الانصهار خط مستقيم عند حافة اللحام.",
				summaryEn: "Cracks bleed sharp jagged lines; porosity shows round clusters; lack of fusion runs straight along weld toes."
			},
			{
				id: "pt-acc",
				titleAr: "تقييم النتائج طبقاً لمعايير القبول",
				titleEn: "Acceptance Criteria Evaluation",
				priority: "applied",
				summaryAr: "التمييز بين الدلالة الخطية (الطول > 3 × العرض) والمستديرة عند تطبيق حدود الطول والأبعاد.",
				summaryEn: "Distinguish linear (L > 3W) vs. rounded indications when applying code size limits."
			},
			{
				id: "pt-apps",
				titleAr: "تطبيقات PT على اللحامات والمسبوكات والمطروقات",
				titleEn: "Welds, Castings & Forgings Applications",
				priority: "applied",
				summaryAr: "ممتاز للألومنيوم والتيتانيوم والفولاذ الأوستنيتي غير المغناطيسي، لكنه لا يصلح للأسطح المسامية كالسيراميك غير المصقول.",
				summaryEn: "Ideal for non-magnetic austenitic SS, Al, and Ti welds/castings; unsuitable for porous materials."
			}
		],
		equations: [{
			titleAr: "معادلة الصعود الشعري داخل شق ضيق",
			titleEn: "Capillary Rise Inside a Fine Surface Crack",
			latex: "h = \\frac{2\\gamma\\cos\\theta}{\\rho g r}",
			assumptionsAr: "شق مفتوح للسطح، خالٍ من الزيوت والرطوبة، بزوايا ترطيب صغيرة (<90°).",
			assumptionsEn: "Clean, dry, surface-breaking capillary with wetting contact angle θ < 90°.",
			symbols: [
				{
					symbol: "h",
					meaningAr: "ارتفاع/عمق السحب الشعري",
					meaningEn: "Capillary rise height",
					unit: "m"
				},
				{
					symbol: "γ",
					meaningAr: "التوتر السطحي للسائل",
					meaningEn: "Surface tension",
					unit: "N/m"
				},
				{
					symbol: "θ",
					meaningAr: "زاوية التلامس",
					meaningEn: "Contact angle",
					unit: "deg"
				},
				{
					symbol: "ρ",
					meaningAr: "كثافة السائل النافذ",
					meaningEn: "Penetrant density",
					unit: "kg/m³"
				},
				{
					symbol: "r",
					meaningAr: "نصف قطر الشق المكافئ",
					meaningEn: "Equivalent capillary radius",
					unit: "m"
				}
			]
		}],
		workedExamples: [{
			titleAr: "مقارنة عمق الاختراق النظري عند تغير زاوية التلامس",
			titleEn: "Effect of Contact Angle on Capillary Pressure",
			problemAr: "احسب النسبة بين القوة الشعرية لسائل ذي زاوية تلامس 10° وآخر ذي زاوية 75° بنفس التوتر السطحي.",
			problemEn: "Compare capillary driving force at contact angle 10° vs. 75° at equal surface tension.",
			stepsAr: [
				"cos(10°) = 0.985.",
				"cos(75°) = 0.259.",
				"النسبة = 0.985 / 0.259 = 3.80×."
			],
			stepsEn: [
				"cos(10°) = 0.985.",
				"cos(75°) = 0.259.",
				"Ratio = 0.985 / 0.259 = 3.80×."
			],
			resultAr: "قوة السحب الشعري أكبر بنحو 3.8 مرات عندما يكون الترطيب ممتازاً (10°).",
			resultEn: "Capillary driving force is ~3.8× stronger with low wetting angle (10°)."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "دلالة طولها 6 mm وعرضها 1.5 mm؛ هل هي خطية أم مستديرة؟",
				promptEn: "An indication measures 6 mm × 1.5 mm. Linear or rounded?",
				hintAr: "تحقق من الشرط L > 3W.",
				hintEn: "Check L > 3W.",
				solutionAr: "بما أن 6 > (3 × 1.5 = 4.5) فهي دلالة خطية (Linear).",
				solutionEn: "6 > 4.5, so it is a linear indication."
			},
			{
				level: "intermediate",
				promptAr: "لماذا يُحظر الرش المباشر للماء أثناء إزالة السائل القابل للغسل بالماء؟",
				promptEn: "Why must direct high-pressure spray be avoided during Method A washing?",
				hintAr: "تأثير الضغط على السائل داخل الشق.",
				hintEn: "Consider wash-out inside shallow cracks.",
				solutionAr: "لتفادي الغسيل الجائر (Over-washing) وإخراج الصبغة من داخل الشروخ السطحية الضحلة.",
				solutionEn: "To prevent over-washing penetrant out of shallow discontinuities."
			},
			{
				level: "advanced",
				promptAr: "ما الحد الأقصى الشائع للكبريت والهالوجينات عند فحص سبائك النيكل والفولاذ الأوستنيتي؟",
				promptEn: "Why and how are sulfur/halogens restricted on austenitic stainless steel and nickel alloys?",
				hintAr: "راجع ASME V Art. 6 متطلبات التلوث.",
				hintEn: "Check ASME V Art. 6 contaminant limits.",
				solutionAr: "تسبب هذه العناصر تشققاً تآكلياً إجهادياً (SCC)، لذا تُفحص شهادة الدفعة لضمان حدود منخفضة (راجع الإصدار التعاقدي).",
				solutionEn: "They induce stress corrosion cracking; batch certs verify controlled low residue per current code."
			}
		],
		labProtocol: {
			titleAr: "تجربة معملية: دورة PT الكاملة على كتلة ألومنيوم مشقوقة",
			titleEn: "Lab Protocol: Complete PT Cycle on Cracked Aluminum Comparator",
			objectiveAr: "تنفيذ المراحل الست ومقارنة وضوح الشروخ بين Type II Visible وType I Fluorescent.",
			objectiveEn: "Execute all 6 steps and compare flaw contrast between visible and fluorescent systems.",
			equipmentAr: [
				"كتلة مقارنة ألومنيوم",
				"طقم Method C مرئي",
				"مصباح UV-A (≥1000 µW/cm² عند 38 cm)",
				"مقياس شدة إضاءة Lux/UV",
				"ميزان حرارة سطحي"
			],
			equipmentEn: [
				"Aluminum crack comparator",
				"Method C visible kit",
				"365 nm UV-A lamp (≥1000 µW/cm² at 38 cm)",
				"Light/UV radiometer",
				"Surface thermometer"
			],
			stepsAr: [
				"تنظيف وتجفيف العينة والتحقق من الحرارة (5–52°C).",
				"تطبيق الصبغة والانتظار لزمن التشرب المحدد.",
				"الإزالة الحذرة بقطعة قماش خالية من الوبر.",
				"رش المطور غير المائي وقياس الدلالات بعد 10 دقائق."
			],
			stepsEn: [
				"Pre-clean, dry, and confirm surface temp (5–52°C).",
				"Apply penetrant and log dwell time.",
				"Remove excess carefully using lint-free cloth.",
				"Apply non-aqueous developer and evaluate after 10 min bleed-out."
			],
			interpretationAr: "تأكد من إعادة الفحص للدلالات المشكوك فيها بعد التنظيف للتمييز بين الدلالة الكاذبة والحقيقية.",
			interpretationEn: "Re-clean and re-test questionable indications to rule out false bleed-out.",
			acceptanceNoteAr: "تُقيّم الأبعاد النهائية وفق مواصفة المشروع وإصدار الكود الحاكم.",
			acceptanceNoteEn: "Evaluate final indication dimensions per the governing code edition."
		},
		standardsScope: [
			{
				code: "ASME Sec V Art 6",
				scopeAr: "متطلبات إجراء فحص PT ومواد الاختبار والإضاءة والحرارة.",
				scopeEn: "PT procedure rules, contaminants, temperature, and lighting.",
				editionNoteAr: "تحقق من أحدث إصدار BPVC.",
				editionNoteEn: "Check current BPVC edition."
			},
			{
				code: "ASTM E165",
				scopeAr: "الممارسة القياسية لتطبيق السوائل النافذة الصناعية.",
				scopeEn: "Standard practice for liquid penetrant examination.",
				editionNoteAr: "راجع جدول الأزمنة الموصى بها.",
				editionNoteEn: "Consult recommended dwell tables."
			},
			{
				code: "ISO 3452-1",
				scopeAr: "مبادئ الفحص وتصنيف الأنظمة الأوروبية/الدولية.",
				scopeEn: "General principles and system classification.",
				editionNoteAr: "مرتبطة بـ ISO 23277 لقبول اللحامات.",
				editionNoteEn: "Paired with ISO 23277 for weld acceptance."
			}
		],
		references: [
			{
				title: "ASNT Nondestructive Testing Handbook, Vol. 2: Liquid Penetrant Testing",
				authorOrBody: "ASNT",
				relevanceAr: "المرجع الرئيسي لأنظمة الإزالة والحساسية.",
				relevanceEn: "Primary guide to systems, sensitivity, and chemistry."
			},
			{
				title: "Handbook of Nondestructive Evaluation",
				authorOrBody: "Charles J. Hellier",
				relevanceAr: "تغطية عملية شاملة لدورة PT.",
				relevanceEn: "Practical PT process controls and case notes."
			},
			{
				title: "Non-Destructive Testing Techniques",
				authorOrBody: "Ravi Prakash",
				relevanceAr: "مقارنة أكاديمية بين المطورات والمذيبات.",
				relevanceEn: "Academic comparison of developers and removers."
			}
		],
		glossary: [
			{
				termEn: "Dwell Time",
				termAr: "زمن التشرب",
				definitionAr: "الفترة الزمنية التي يبقى فيها السائل النافذ على السطح ليتغلغل داخل الشروخ.",
				definitionEn: "Duration penetrant remains on the surface to enter open discontinuities."
			},
			{
				termEn: "Bleed-Out",
				termAr: "النزف العكسي",
				definitionAr: "سحب المطور للسائل النافذ من داخل الشق إلى السطح لإظهار الدلالة.",
				definitionEn: "Reverse capillary action drawing trapped penetrant back into the developer film."
			},
			{
				termEn: "Post-Emulsifiable",
				termAr: "مستحلب بعدي",
				definitionAr: "سائل نافذ يحتاج لإضافة مستحلب منفصل ليصبح قابلاً للإزالة بالماء.",
				definitionEn: "Penetrant requiring a separate emulsifier step prior to water rinsing."
			}
		],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: إعداد إجراء PT (Method C & D) لخزان ستانلس 316L",
			titleEn: "Capstone: PT Procedure for a 316L Stainless Tank Weld",
			briefAr: "أعد إجراء عمل مكتمل لفحص لحامات 316L يشمل حدود الكبريت والكلوريد، فحص الإضاءة، قائمة تحقق قبل الفحص، وتقرير نتائج جاهز للتوقيع.",
			briefEn: "Write a complete PT procedure for 316L welds detailing contaminant limits, light calibration, pre-test checklist, and evaluation log.",
			deliverablesAr: [
				"بطاقة اختيار النظام والمواد",
				"نموذج قياس شدة UV/Lux",
				"ورقة تقييم الدلالات (خطية/مستديرة)"
			],
			deliverablesEn: [
				"System & batch-cert selection sheet",
				"UV/Lux meter verification log",
				"Linear/rounded indication evaluation form"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أي طريقة إزالة تُستخدم عند الفحص الميداني الموضعي دون مصدر ماء؟",
				promptEn: "Which removal method is best for portable spot checks without water supply?",
				optionsAr: [
					"Method A",
					"Method B",
					"Method C",
					"Method D"
				],
				optionsEn: [
					"Method A",
					"Method B",
					"Method C",
					"Method D"
				],
				correctIndex: 2,
				answerAr: "Method C (المزال بالمذيب).",
				answerEn: "Method C (solvent-removable)."
			},
			{
				type: "numeric",
				promptAr: "إذا كان عرض دلالة خطية 1.2 mm، فما أقل طول لتصنيفها كدلالة خطية (L > 3W)؟",
				promptEn: "Minimum length for a 1.2 mm wide indication to be classified linear?",
				answerAr: "أكبر من 3 × 1.2 = 3.6 mm.",
				answerEn: "Greater than 3 × 1.2 = 3.6 mm."
			},
			{
				type: "essay",
				promptAr: "فسر كيف يؤدي التنظيف بالقذف الرملي إلى فشل اختبار السوائل النافذة.",
				promptEn: "Explain why grit blasting before PT can hide genuine surface cracks.",
				answerAr: "تسبب حبيبات الرمل/الخردق تشوهاً لدناً للسطح (Smearing) يغلق أفواه الشروخ الدقيقة فيمنع السائل من الدخول.",
				answerEn: "Abrasive impact peens/smears soft metal across tight crack openings, blocking capillary entry."
			}
		],
		technicalReviewNoteAr: "تحقق من شهادات خلو المواد من الهالوجينات والكبريت على السبائك الأوستنيتية والتيتانيوم ومن قياس الإضاءة الفعلي قبل الفحص.",
		technicalReviewNoteEn: "Confirm batch halogen/sulfur certs for austenitic SS/Ti and calibrated light intensity before inspection."
	},
	"book-mt": {
		bookId: "book-mt",
		priorityTier: 1,
		auditGapLabelAr: "أولوية قصوى · يحتاج تعميق منحنى B-H والتفسير",
		auditGapLabelEn: "Priority 1 · Deepen B-H curves & interpretation",
		targetStudyHours: 18,
		learningObjectivesAr: [
			"تفسير منحنى التخلف المغناطيسي (B-H Hysteresis) للتمييز بين المواد الصلبة واللينة مغناطيسياً.",
			"اختيار اتجاه المغنطة (طولي/دائري) ونوع التيار (AC/DC/HWDC) بما يناسب اتجاه وعمق العيب.",
			"التحقق من حساسية المجال وإزالة المغنطة المتبقية وقياسها بعد الفحص."
		],
		learningObjectivesEn: [
			"Interpret B-H hysteresis loops to compare hard vs. soft ferromagnetic materials.",
			"Select magnetization orientation (longitudinal/circular) and current (AC/DC/HWDC) per flaw orientation/depth.",
			"Verify field strength/direction and execute demagnetization with residual-field measurement."
		],
		deepTopics: [
			{
				id: "mt-props",
				titleAr: "الخصائص المغناطيسية للمواد (Ferro / Para / Dia)",
				titleEn: "Ferro-, Para- & Diamagnetic Properties",
				priority: "core",
				summaryAr: "يقتصر MT على المواد الفيرومغناطيسية ذات النفاذية العالية مثل الفولاذ الكربوني، ولا يعمل على الألومنيوم أو الفولاذ الأوستنيتي.",
				summaryEn: "MT works solely on ferromagnetic alloys (e.g., carbon/low-alloy steel) and cannot inspect austenitic SS or aluminum."
			},
			{
				id: "mt-bh",
				titleAr: "منحنى B-H وتحليل Hysteresis",
				titleEn: "B-H Hysteresis Loop Analysis",
				priority: "core",
				summaryAr: "تحدد المساحة داخل الحلقة الطاقة المفقودة والمغناطيسية المتبقية (Retentivity) والقوة القسرية (Coercivity) المطلوبة لنزع المغنطة.",
				summaryEn: "Loop width reflects retentivity and coercive force—governing how strongly residual magnetism persists after testing."
			},
			{
				id: "mt-bh-units",
				titleAr: "كثافة الفيض (B) وشدة المجال (H)",
				titleEn: "Flux Density (B) vs. Field Strength (H)",
				priority: "core",
				summaryAr: "ترتبط كثافة الفيض بشدة المجال عبر النفاذية المغناطيسية B = μ₀ μ_r H، ويُقاس B بالتسلا/جاوس وH بـ A/m أو Oersted.",
				summaryEn: "B measures magnetic lines per area (Tesla/Gauss); H measures magnetizing force (A/m or Oersted).",
				formulaLatex: "B = \\mu_0 \\mu_r H"
			},
			{
				id: "mt-methods",
				titleAr: "طرق المغنطة ومقارنة استخداماتها",
				titleEn: "Magnetization Methods (Yoke, Prod, Coil, Headshot)",
				priority: "core",
				summaryAr: "الـ Yoke محمول ويولّد فيضاً طولياً آمناً دون أقواس؛ الـ Prod قد يسبب حروق قوس؛ الملف يولّد مجالاً طولياً؛ التمرير المباشر يولّد مجالاً دائرياً.",
				summaryEn: "Yokes are portable and arc-free; prods risk arc burns; coils create longitudinal fields; direct head-shot/central conductor creates circular fields."
			},
			{
				id: "mt-acdc",
				titleAr: "تأثير AC مقابل DC وHWDC على العمق",
				titleEn: "AC vs. DC/HWDC Depth Sensitivity",
				priority: "core",
				summaryAr: "التيار المتردد (AC) يمنح أعلى حساسية سطحية بفعل تأثير الجلد ويحرك الجسيمات؛ بينما يخترق DC/HWDC العيوب تحت السطحية.",
				summaryEn: "AC maximizes surface flaw sensitivity (skin effect + particle mobility); HWDC/FWDC penetrates subsurface discontinuities."
			},
			{
				id: "mt-orient",
				titleAr: "المجال الطولي والدائري وزاوية الكشف",
				titleEn: "Longitudinal vs. Circular Fields & Flaw Angle",
				priority: "core",
				summaryAr: "أقوى تسرب فيض يحدث عندما يكون الشق عمودياً (90°) على خطوط الفيض؛ ويقل الكشف بشدة تحت 45°.",
				summaryEn: "Peak flux leakage occurs when flaws cross flux lines at 90°; sensitivity drops sharply below 45°."
			},
			{
				id: "mt-dir",
				titleAr: "اختيار اتجاه المغنطة وتغطية اتجاهين",
				titleEn: "Dual-Orientation Coverage Rule",
				priority: "applied",
				summaryAr: "يُشترط مسح كل منطقة في اتجاهين متعامدين تقريباً لضمان اكتشاف الشروخ الطولية والعرضية معاً.",
				summaryEn: "Inspect each zone in two roughly perpendicular orientations to catch both longitudinal and transverse cracks."
			},
			{
				id: "mt-media",
				titleAr: "الجسيمات الجافة والرطبة (المرئية والفلورية)",
				titleEn: "Dry vs. Wet Particles (Visible & Fluorescent)",
				priority: "core",
				summaryAr: "الجسيمات الجافة ممتازة للأسطح الخشنة والحارة؛ الرطبة الفلورية تمنح أعلى حساسية للشروخ الدقيقة جداً.",
				summaryEn: "Dry powder suits rough/hot surfaces; wet fluorescent suspension maximizes sensitivity to fine fatigue cracks."
			},
			{
				id: "mt-verify",
				titleAr: "وسائل التحقق (Pie Gauge, QQI, Dead-Weight Lift)",
				titleEn: "Sensitivity Verification (QQI, Pie Gauge, Lift Test)",
				priority: "applied",
				summaryAr: "اختبار رفع الوزن للـ Yoke (4.5 kg AC / 18.1 kg DC نموذجياً)، واختبار QQI أو Pie Gauge للتحقق من الاتجاه وكفاية المجال.",
				summaryEn: "Yoke lift-weight checks (4.5 kg AC / 18.1 kg DC typical) plus Pie Gauge / QQI shims confirm field direction and adequacy."
			},
			{
				id: "mt-coat",
				titleAr: "تأثير سمك الطلاء والسطح على الحساسية",
				titleEn: "Coating Thickness Effects",
				priority: "applied",
				summaryAr: "يزيد الطلاء السميك فجوة الهواء بين الجسيمات وتسرب الفيض مما يضعف الحقول؛ لذا يجب التحقق منه تجريبياً عند تجاوز 50 µm.",
				summaryEn: "Non-conductive coatings act as lift-off reducing leakage strength; coatings >~50 µm require performance verification."
			},
			{
				id: "mt-demag",
				titleAr: "نزع المغنطة (Demagnetization) وقياس المتبقي",
				titleEn: "Demagnetization & Residual Field Checks",
				priority: "applied",
				summaryAr: "ضروري قبل اللحام اللاحق (لتجنب Arc Blow) وللمكونات الدوارة؛ ويُقاس بمقياس Gauss/Tesla للتأكد من هبوط المتبقي (مثال: ≤3 Gauss).",
				summaryEn: "Essential before re-welding (to prevent arc blow) and on bearings; verified with a calibrated field meter."
			},
			{
				id: "mt-interp",
				titleAr: "تفسير الدلالات ومعايير القبول",
				titleEn: "Indication Interpretation & Acceptance",
				priority: "applied",
				summaryAr: "تكون دلالة الشق السطحي حادة وبارزة، وتحت السطحي عريضة وضبابية؛ ويجب تمييز تأثير تغير المقطع (Magnetic Writing).",
				summaryEn: "Surface cracks yield sharp, raised ridges; subsurface flaws yield fuzzy wide bands; guard against magnetic writing."
			}
		],
		equations: [{
			titleAr: "كثافة الفيض المغناطيسي",
			titleEn: "Magnetic Flux Density Relation",
			latex: "B = \\mu_0 \\mu_r H",
			assumptionsAr: "ضمن الجزء الخطي قبل التشبع المغناطيسي في منحنى B-H.",
			assumptionsEn: "Valid below magnetic saturation along the B-H curve.",
			symbols: [
				{
					symbol: "B",
					meaningAr: "كثافة الفيض المغناطيسي",
					meaningEn: "Flux density",
					unit: "Tesla (T)"
				},
				{
					symbol: "μ₀",
					meaningAr: "نفاذية الفراغ (4π×10⁻⁷)",
					meaningEn: "Vacuum permeability",
					unit: "H/m"
				},
				{
					symbol: "μ_r",
					meaningAr: "النفاذية النسبية للمعدن",
					meaningEn: "Relative permeability",
					unit: "—"
				},
				{
					symbol: "H",
					meaningAr: "شدة المجال المغناطيسي",
					meaningEn: "Field strength",
					unit: "A/m"
				}
			]
		}],
		workedExamples: [{
			titleAr: "تحويل قراءة مقياس الجاوس إلى ميلي تسلا",
			titleEn: "Gauss to mT Residual Field Conversion",
			problemAr: "أظهر مقياس الحقل المتبقي بعد نزع المغنطة قراءة 2.5 Gauss. عبر عنها بالميكرو تسلا وقيّم القبول مقابل حد 3 Gauss.",
			problemEn: "A residual field meter reads 2.5 Gauss after demagnetization. Convert to µT and check against a 3 Gauss limit.",
			stepsAr: [
				"1 Tesla = 10,000 Gauss ⇒ 1 Gauss = 100 µT.",
				"2.5 × 100 = 250 µT.",
				"بما أن 2.5 ≤ 3.0 فالمكوّن مقبول."
			],
			stepsEn: [
				"1 Gauss = 100 µT.",
				"2.5 × 100 = 250 µT.",
				"2.5 ≤ 3.0 Gauss → acceptable."
			],
			resultAr: "250 µT (مقبول ضمن حد ≤3 Gauss).",
			resultEn: "250 µT (passes ≤3 Gauss threshold)."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "ما الاتجاه الأمثل لخطوط الفيض لاكتشاف شرخ طولي موازٍ لمحور اللحام؟",
				promptEn: "What flux direction detects a longitudinal crack along a weld axis?",
				hintAr: "زاوية التقاطع المثلى 90°.",
				hintEn: "Optimal angle is 90°.",
				solutionAr: "فيض عرضي (عمودي على محور اللحام).",
				solutionEn: "Transverse flux (perpendicular to weld axis)."
			},
			{
				level: "intermediate",
				promptAr: "لماذا لا يُنصح بالاعتماد على AC وحده لكشف الشوائب العميقة تحت السطح؟",
				promptEn: "Why is AC limited for subsurface flaws?",
				hintAr: "تأثير الجلد (Skin Effect).",
				hintEn: "Consider skin effect.",
				solutionAr: "يُركّز التيار المتردد المجال على السطح فقط، لذا يقل اختراقه مقارنة بـ DC أو HWDC.",
				solutionEn: "AC concentrates flux at the surface; DC/HWDC provides deeper subsurface penetration."
			},
			{
				level: "advanced",
				promptAr: "كيف تميز دلالة Magnetic Writing عن شرخ حقيقي؟",
				promptEn: "How do you distinguish magnetic writing from a true crack?",
				hintAr: "قم بنزع المغنطة وأعد الفحص.",
				hintEn: "Demagnetize and re-inspect.",
				solutionAr: "تظهر دلالة الكتابة المغناطيسية بشكل عشوائي ضعيف وتختفي تماماً بعد نزع المغنطة وإعادة الاختبار.",
				solutionEn: "Magnetic writing appears irregular/fuzzy and disappears after demagnetization and re-testing."
			}
		],
		labProtocol: {
			titleAr: "تجربة معملية: اختبار رفع الـ Yoke وكشف الشروخ باتجاهين متعامدين",
			titleEn: "Lab Protocol: Yoke Dead-Weight Verification & Dual-Axis Scan",
			objectiveAr: "توثيق قدرة الرفع، استخدام Pie Gauge، ومسح وصلة لحام كربونية.",
			objectiveEn: "Verify yoke lift power, confirm direction via Pie Gauge, and scan a steel weld.",
			equipmentAr: [
				"AC/DC Yoke",
				"أوزان اختبار 4.5 kg / 18.1 kg",
				"Pie Gauge / QQI",
				"حبر أبيض وجسيمات سوداء رطبة",
				"مقياس Gauss"
			],
			equipmentEn: [
				"AC/DC Yoke",
				"4.5 kg / 18.1 kg dead-weight blocks",
				"Pie Gauge / QQI shim",
				"White contrast paint & wet black ink",
				"Gauss meter"
			],
			stepsAr: [
				"تحقق من رفع الوزن المعاير.",
				"طبق طبقة تباين رقيقة وضع Pie Gauge لإثبات وضوح الخطوط.",
				"امسح اللحام في اتجاهين متعامدين (0° و90°).",
				"انزع المغنطة وتحقق من قراءة مقياس Gauss."
			],
			stepsEn: [
				"Verify dead-weight lifting force.",
				"Apply thin contrast paint and confirm Pie Gauge pattern.",
				"Scan weld in two perpendicular orientations (0° and 90°).",
				"Demagnetize and log final Gauss reading."
			],
			interpretationAr: "قارن أي دلالة حادة بمقياس العرض/الطول وحدد إن كانت خطية أو مستديرة.",
			interpretationEn: "Measure sharp indications and distinguish linear vs. rounded geometry.",
			acceptanceNoteAr: "قد تتغير أوزان الاختبار أو حدود الطلاء باختلاف الكود (ASME V Art. 7 vs. ASTM E709).",
			acceptanceNoteEn: "Lift weights and coating checks vary across editions (ASME V Art. 7 vs. ASTM E709)."
		},
		standardsScope: [
			{
				code: "ASME Sec V Art 7",
				scopeAr: "إجراءات فحص الجسيمات المغناطيسية والتحقق من الحساسية.",
				scopeEn: "MT methods, field adequacy, and lift-weight verification.",
				editionNoteAr: "راجع إصدار BPVC المعتمد.",
				editionNoteEn: "Verify BPVC edition."
			},
			{
				code: "ASTM E709",
				scopeAr: "الدليل الشامل للممارسات المعملية والميدانية لـ MT.",
				scopeEn: "Comprehensive industrial guide for MT.",
				editionNoteAr: "مهم لاختيار الجسيمات ومقاييس QQI.",
				editionNoteEn: "Detailed QQI and particle controls."
			},
			{
				code: "ISO 9934-1",
				scopeAr: "المبادئ العامة للفحص المغناطيسي.",
				scopeEn: "General principles for magnetic particle testing.",
				editionNoteAr: "ترتبط بـ ISO 23278 لقبول اللحامات.",
				editionNoteEn: "Paired with ISO 23278 acceptance."
			}
		],
		references: [{
			title: "ASNT Nondestructive Testing Handbook, Vol. 8: Magnetic Testing",
			authorOrBody: "ASNT",
			relevanceAr: "مرجع نظري ومعملي متقدم في المغنطة.",
			relevanceEn: "Deep reference on magnetic theory and media."
		}, {
			title: "Practical Non-Destructive Testing",
			authorOrBody: "Baldev Raj et al.",
			relevanceAr: "أمثلة عملية لتفسير الدلالات الصناعية.",
			relevanceEn: "Industrial interpretation cases."
		}],
		glossary: [
			{
				termEn: "Retentivity",
				termAr: "الاحتفاظ المغناطيسي",
				definitionAr: "الفيض المغناطيسي المتبقي بعد إزالة قوة المغنطة.",
				definitionEn: "Residual flux density remaining after removing magnetizing force."
			},
			{
				termEn: "Coercivity",
				termAr: "القوة القسرية",
				definitionAr: "المجال العكسي المطلوب لتصفير المغنطة المتبقية.",
				definitionEn: "Reverse magnetizing force needed to reduce residual flux to zero."
			},
			{
				termEn: "QQI",
				termAr: "مؤشر الجودة الكمي",
				definitionAr: "شريحة حديدية رقيقة تحوي عيوباً صناعية تُستخدم لإثبات كفاية المجال واتجاهه.",
				definitionEn: "Thin ferromagnetic shim with artificial flaws proving field strength and direction."
			}
		],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: خطة MT لوصلة T-Joint مع اختبار نزع المغنطة",
			titleEn: "Capstone: MT Plan for a Carbon-Steel T-Joint with Demag Audit",
			briefAr: "صمم خطة فحص Yoke لوصلة زاوية مع تحديد مواقع الأقطاب، حدود الطلاء، اختبار الحساسية، وبروتوكول نزع المغنطة.",
			briefEn: "Plan yoke placements, coating check, QQI verification, and demagnetization acceptance for a welded T-joint.",
			deliverablesAr: [
				"مخطط اتجاهات وضع الـ Yoke",
				"سجل تحقق الحساسية والوزن",
				"تقرير فحص وتقييم الدلالات"
			],
			deliverablesEn: [
				"Yoke orientation sketch",
				"Weight & QQI verification log",
				"MT evaluation report"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أي معدن لا يمكن فحصه بطريقة MT؟",
				promptEn: "Which metal CANNOT be inspected with MT?",
				optionsAr: [
					"فولاذ كربوني",
					"حديد زهر",
					"فولاذ أوستنيتي 316L",
					"فولاذ سبائكي Cr-Mo"
				],
				optionsEn: [
					"Carbon steel",
					"Cast iron",
					"316L Austenitic SS",
					"Cr-Mo alloy steel"
				],
				correctIndex: 2,
				answerAr: "فولاذ أوستنيتي 316L غير مغناطيسي.",
				answerEn: "316L Austenitic SS is non-ferromagnetic."
			},
			{
				type: "numeric",
				promptAr: "حوّل 4 Gauss إلى ميكرو تسلا.",
				promptEn: "Convert 4 Gauss to microtesla (µT).",
				answerAr: "4 × 100 = 400 µT.",
				answerEn: "400 µT."
			},
			{
				type: "essay",
				promptAr: "لماذا ينتج التيار المتردد AC دلالات أوضح من DC للشروخ السطحية؟",
				promptEn: "Why does AC produce stronger indications for surface cracks than DC?",
				answerAr: "لأن تأثير الجلد يُركّز خطوط الفيض قرب السطح مباشرة إضافة إلى اهتزاز الجسيمات مما يزيد حركتها نحو تسرب الفيض.",
				answerEn: "Skin effect concentrates flux near the surface, and AC oscillation enhances particle mobility toward leakage fields."
			}
		],
		technicalReviewNoteAr: "تحقق دائماً من سلامة العزل الكهربائي للأجهزة وعدم وجود أبخرة قابلة للاشتعال قبل استخدام Yoke أو Prod.",
		technicalReviewNoteEn: "Verify electrical insulation and absence of flammable vapors before energized MT operations."
	},
	"book-rt": {
		bookId: "book-rt",
		priorityTier: 1,
		auditGapLabelAr: "أولوية قصوى · يحتاج توسعة فيزياء الإشعاع والسلامة وDR/CT",
		auditGapLabelEn: "Priority 1 · Major expansion: physics, safety & DR/CT",
		targetStudyHours: 32,
		learningObjectivesAr: [
			"اشتقاق وتطبيق قانون التوهين الأسي وقيمة نصف السمك (HVL) وقانون التربيع العكسي.",
			"شرح تفاعل الإشعاع مع المادة (كهروضوئي، كومبتون، إنتاج الأزواج) وحساب عدم الوضوح الهندسي Ug.",
			"تصنيف أنواع IQI (سلكي/ثقبي) وتفسير عيوب اللحام الحجمية والمستوية على الفيلم أو صور DR/CR.",
			"تطبيق مبادئ السلامة الإشعاعية (ALARA) وحساب المسافة الآمنة وإجراءات الطوارئ."
		],
		learningObjectivesEn: [
			"Apply exponential attenuation, half-value layer (HVL), and inverse-square law calculations.",
			"Explain photoelectric, Compton, and pair-production interactions and calculate geometric unsharpness (Ug).",
			"Distinguish wire vs. hole IQIs and interpret volumetric vs. planar weld defects on film and DR/CR.",
			"Apply ALARA radiation-safety controls, exclusion zones, and emergency response basics."
		],
		deepTopics: [
			{
				id: "rt-math",
				titleAr: "الأساس الرياضي لفيزياء الإشعاع",
				titleEn: "Mathematical Radiation Physics",
				priority: "core",
				summaryAr: "يتبع امتصاص الإشعاع علاقة أسية مع السمك، ويُعبّر عن زمن التعرض بـ Curie-min أو mA-min وفق المسافة.",
				summaryEn: "Photon attenuation follows Beer-Lambert exponential decay with thickness and energy-dependent coefficient µ.",
				formulaLatex: "I = I_0 e^{-\\mu x}, \\quad \\text{HVL} = \\frac{\\ln 2}{\\mu}"
			},
			{
				id: "rt-inter",
				titleAr: "تفاعل الإشعاع: كهروضوئي، كومبتون، إنتاج الأزواج",
				titleEn: "Photoelectric, Compton & Pair Production",
				priority: "core",
				summaryAr: "الظاهرة الكهروضوئية تهيمن عند الطاقات المنخفضة وتعطي تبايناً عالياً؛ كومبتون يسبب التشتت عند الطاقات المتوسطة؛ إنتاج الأزواج يحدث فوق 1.022 MeV.",
				summaryEn: "Photoelectric dominates low energies (high contrast); Compton scattering degrades contrast at mid-energies; pair production starts >1.022 MeV."
			},
			{
				id: "rt-qual",
				titleAr: "حسابات جودة الصورة والوضوح والتباين",
				titleEn: "Contrast, Density & Definition Metrics",
				priority: "core",
				summaryAr: "التباين الإشعاعي يعتمد على تدرج الفيلم (G) وطاقة المصدر والتشتت، بينما يرتبط الوضوح بحجم البؤرة وموضع الجسم.",
				summaryEn: "Radiographic contrast depends on subject absorption, beam energy, and film gradient; definition depends on focal spot and geometry."
			},
			{
				id: "rt-ug",
				titleAr: "عدم الوضوح الهندسي (Ug) حسابياً وتطبيقياً",
				titleEn: "Geometric Unsharpness Calculations",
				priority: "core",
				summaryAr: "يزداد Ug مع حجم البؤرة وبعد الجسم عن الفيلم ويقل كلما زادت مسافة المصدر إلى الجسم.",
				summaryEn: "Ug scales with source/focal size and object-to-film distance, decreasing as source-to-object distance increases.",
				formulaLatex: "U_g = \\frac{F \\cdot t}{d} = \\frac{F \\cdot t}{D - t}"
			},
			{
				id: "rt-film",
				titleAr: "خصائص الفيلم (Characteristic Curve) والمعالجة",
				titleEn: "Film Characteristics & Processing",
				priority: "core",
				summaryAr: "يربط المنحنى المميز الكثافة الضوئية (D) بلوغاريتم التعرض؛ وتتضمن المعالجة: إظهار، إيقاف، تثبيت، غسيل، وتجفيف.",
				summaryEn: "H&D curves plot optical density vs. log exposure; processing includes develop, stop, fix, wash, and dry."
			},
			{
				id: "rt-iqi",
				titleAr: "أنواع IQI: السلكي (Wire) والثقبي (Hole)",
				titleEn: "Wire vs. Hole-Type IQIs",
				priority: "core",
				summaryAr: "مؤشر الثقب يتحقق من حساسية التباين والوضوح (مثل 2-2T)، بينما يحدد المؤشر السلكي أصغر سلك مرئي (Essential Wire).",
				summaryEn: "Hole IQIs verify contrast/definition (e.g., 2-2T); wire IQIs specify an essential visible wire diameter."
			},
			{
				id: "rt-sens",
				titleAr: "حساسية الفحص وجودة الصورة",
				titleEn: "Radiographic Sensitivity & Density Limits",
				priority: "applied",
				summaryAr: "نطاق الكثافة الشائع 2.0–4.0 لأشعة جاما و1.8–4.0 للأشعة السينية (تحقق من الكود الحاكم).",
				summaryEn: "Typical density acceptance windows span ~1.8–4.0 (verify governing code edition and viewing illuminator rating)."
			},
			{
				id: "rt-flaws",
				titleAr: "تصنيف العيوب الظاهرة في الصور الإشعاعية",
				titleEn: "Weld Defect Radiographic Appearance",
				priority: "core",
				summaryAr: "المسامية دوائر داكنة؛ الخبث خطوط غير منتظمة؛ نقص الانصهار خط داكن مستقيم عند الحافة؛ التنجستن بقعة بيضاء لامعة.",
				summaryEn: "Porosity = dark spots; slag = jagged dark inclusions; LOF = straight dark edge; tungsten = bright white dot."
			},
			{
				id: "rt-vol",
				titleAr: "التمييز بين العيوب الحجمية والمستوية",
				titleEn: "Volumetric vs. Planar Defect Sensitivity",
				priority: "core",
				summaryAr: "يكشف RT العيوب الحجمية بكفاءة عالية، لكن الشروخ المستوية ونقص الانصهار تتطلب محاذاة الشعاع مع مستوى العيب.",
				summaryEn: "RT excels at volumetric flaws; planar cracks/LOF may be missed unless the beam aligns tightly with the flaw plane."
			},
			{
				id: "rt-dr",
				titleAr: "التصوير الرقمي DR وComputed Radiography CR",
				titleEn: "Digital (DR) & Computed Radiography (CR)",
				priority: "advanced",
				summaryAr: "CR يستخدم ألواح فسفور قابلة لإعادة الاستخدام؛ DR يستخدم كواشف لوحية مسطحة (DDA) تعطي صوراً فورية ونطاقاً ديناميكياً واسعاً.",
				summaryEn: "CR uses reusable imaging plates; DR flat-panel DDAs deliver instant images, high SNR, and wide dynamic range."
			},
			{
				id: "rt-eval",
				titleAr: "تفسير وتقييم الصور الإشعاعية",
				titleEn: "Image Interpretation & Film Artifacts",
				priority: "applied",
				summaryAr: "تجب معرفة عيوب المعالجة (خدوش، كهرباء ساكنة، بقع مطور) لعدم الخلط بينها وبين عيوب اللحام.",
				summaryEn: "Distinguish processing artifacts (static marks, crimp marks, chemical stains) from true metallurgical discontinuities."
			},
			{
				id: "rt-ct",
				titleAr: "أساسيات التصوير المقطعي الصناعي (Industrial CT)",
				titleEn: "Industrial Computed Tomography (CT) Basics",
				priority: "advanced",
				summaryAr: "يجمع CT مئات الإسقاطات لإعادة بناء مجسم ثلاثي الأبعاد للعيوب والقياسات الداخلية بدقة.",
				summaryEn: "CT reconstructs 3D volumetric models from multi-angle radiographs for complex internal metrology."
			},
			{
				id: "rt-rep",
				titleAr: "فصل مستقل: السلامة الإشعاعية وتقارير RT",
				titleEn: "Radiation Safety (ALARA), Emergencies & RT Reports",
				priority: "core",
				summaryAr: "التحكم عبر الزمن والمسافة والتدريع، حساب منطقة الخطر (2 mR/h / 20 µSv/h)، استخدام Dosimeter/Survey Meter، وخطة طوارئ انحشار المصدر.",
				summaryEn: "Control dose via Time-Distance-Shielding, demarcate barriers with calibrated survey meters, wear dosimeters, and maintain stuck-source emergency plans."
			}
		],
		equations: [{
			titleAr: "عدم الوضوح الهندسي والتوهين الأسي",
			titleEn: "Geometric Unsharpness & Exponential Attenuation",
			latex: "U_g = \\frac{F \\cdot t}{d}, \\qquad I = I_0 e^{-\\mu x}, \\qquad I_2 = I_1\\left(\\frac{d_1}{d_2}\\right)^2",
			assumptionsAr: "حزمة إشعاع ضيقة غير مشتتة لحساب التوهين البسيط (عامل البناء B يُضاف في التدريع الفعلي).",
			assumptionsEn: "Narrow-beam assumption for simple attenuation; apply buildup factor B for thick-wall shielding design.",
			symbols: [
				{
					symbol: "U_g",
					meaningAr: "عدم الوضوح الهندسي",
					meaningEn: "Geometric unsharpness",
					unit: "mm"
				},
				{
					symbol: "F",
					meaningAr: "حجم البؤرة / المصدر",
					meaningEn: "Source / focal-spot size",
					unit: "mm"
				},
				{
					symbol: "t",
					meaningAr: "المسافة من وجه الجسم للفيلم",
					meaningEn: "Object-to-film distance",
					unit: "mm"
				},
				{
					symbol: "d",
					meaningAr: "المسافة من المصدر لوجه الجسم",
					meaningEn: "Source-to-object distance",
					unit: "mm"
				},
				{
					symbol: "μ",
					meaningAr: "معامل التوهين الخطي",
					meaningEn: "Linear attenuation coeff.",
					unit: "cm⁻¹"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب Ug والتأكد من مطابقة ASME V Art. 2",
			titleEn: "Geometric Unsharpness Compliance Check",
			problemAr: "مصدر Ir-192 بقطر 3 mm، سماكة لحام t = 25 mm، مسافة مصدر-فيلم D = 625 mm. احسب Ug.",
			problemEn: "A 3 mm Ir-192 source exposes a 25 mm weld at SFD = 625 mm. Calculate Ug.",
			stepsAr: ["d = D − t = 625 − 25 = 600 mm.", "Ug = (F × t) / d = (3 × 25) / 600 = 0.125 mm."],
			stepsEn: ["d = 625 − 25 = 600 mm.", "Ug = (3 × 25) / 600 = 0.125 mm."],
			resultAr: "Ug = 0.125 mm (أقل بكثير من الحد المرجعي 0.51 mm للسماكات تحت 50 mm).",
			resultEn: "Ug = 0.125 mm (well below typical 0.51 mm ceiling for t < 50 mm)."
		}, {
			titleAr: "تخفيض شدة الجرعة عبر 3 طبقات نصف سمك (HVL)",
			titleEn: "Radiation Shielding Using Half-Value Layers",
			problemAr: "شدة الإشعاع 100 mGy/h عند موقع معين. ما الشدة المتبقية بعد حاجز سماكته 3 HVL؟",
			problemEn: "Initial dose rate is 100 mGy/h. Find remaining rate behind 3 HVLs of shielding.",
			stepsAr: ["I = I₀ / 2ⁿ = 100 / 2³ = 100 / 8 = 12.5 mGy/h."],
			stepsEn: ["I = 100 / 2³ = 12.5 mGy/h."],
			resultAr: "12.5 mGy/h (انخفضت الشدة بنسبة 87.5%).",
			resultEn: "12.5 mGy/h (87.5% reduction)."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "إذا تضاعفت المسافة من مصدر مشع، فكم تصبح شدة الإشعاع؟",
				promptEn: "If distance from a point source doubles, what happens to dose rate?",
				hintAr: "قانون التربيع العكسي.",
				hintEn: "Inverse-square law.",
				solutionAr: "تنخفض إلى الربع (1/4).",
				solutionEn: "Drops to one quarter (25%)."
			},
			{
				level: "intermediate",
				promptAr: "احسب أقل SFD لتصوير لحام سماكته 30 mm بمصدر 2.5 mm مع حد Ug ≤ 0.51 mm.",
				promptEn: "Find minimum SFD for t = 30 mm, F = 2.5 mm, and Ug ≤ 0.51 mm.",
				hintAr: "d = F·t/Ug ثم D = d + t.",
				hintEn: "Solve d = F·t/Ug then add t.",
				solutionAr: "d = (2.5×30)/0.51 = 147.1 mm ⇒ SFD ≥ 177.1 mm.",
				solutionEn: "d = 147.1 mm → SFD ≥ 177.1 mm."
			},
			{
				level: "advanced",
				promptAr: "اذكر سبب انخفاض احتمال اكتشاف شرخ عمودي مائل بزاوية 35° عن شعاع جاما.",
				promptEn: "Explain why a tight crack tilted 35° off the beam axis may be missed on RT.",
				hintAr: "تغير السمك الفعلي الذي يقطعه الشعاع.",
				hintEn: "Consider differential attenuation path length.",
				solutionAr: "يمر الشعاع عبر مسافة هواء قصيرة جداً داخل الشق المائل فلا يحدث فرق ملحوظ في التوهين أو الكثافة الضوئية.",
				solutionEn: "Path length through the thin tilted air gap is negligible, producing minimal density contrast."
			}
		],
		labProtocol: {
			titleAr: "تجربة معملية / محاكاة: تخطيط تصوير SWSI وحساب زمن التعرض والمنطقة الآمنة",
			titleEn: "Lab Protocol: SWSI Shot Planning, Exposure & Safety Cordon",
			objectiveAr: "تحديد Ug واختيار السلك الأساسي IQI وحساب زمن التعرض ومسافة الحاجز الآمن.",
			objectiveEn: "Calculate Ug, select essential IQI wire, determine exposure time, and map safety boundary.",
			equipmentAr: [
				"منحنى تعريض Ir-192",
				"فيلم ASTM Class II أو لوح DR",
				"مؤشر جودة صورة IQI",
				"جهاز قياس إشعاع Survey Meter",
				"فيلم/أداة قراءة كثافة Densitometer"
			],
			equipmentEn: [
				"Ir-192 exposure chart",
				"ASTM Class II film / DR panel",
				"IQI set",
				"Calibrated survey meter",
				"Densitometer"
			],
			stepsAr: [
				"تحقق من نوع اللحام واختر تقنية التصوير (SWSI / DWSI / DWDI).",
				"احسب Ug وتأكد من مطابقته.",
				"حدد زمن التعرض لتحقيق كثافة 2.5–3.0.",
				"احسب مسافة الحاجز وتحقق بمقياس الإشعاع بعد خروج المصدر."
			],
			stepsEn: [
				"Select geometry (SWSI/DWSI/DWDI).",
				"Compute Ug and confirm limit.",
				"Determine exposure time for D = 2.5–3.0.",
				"Calculate cordon distance and verify with survey meter upon exposure."
			],
			interpretationAr: "تحقق من ظهور السلك المطلوب والكثافة في نطاق الشيم واللحام وعدم وجود خدوش أو علامات ضغط.",
			interpretationEn: "Confirm essential IQI visibility, density variation limits across weld/shim, and zero film artifacts.",
			acceptanceNoteAr: "تُتبع لوائح الوقاية الإشعاعية المحلية (مثل IAEA / ENRRA / NRC) دون استثناء.",
			acceptanceNoteEn: "Strictly obey national radiation protection regulations (e.g., IAEA / NRC / local authority)."
		},
		standardsScope: [
			{
				code: "ASME Sec V Art 2",
				scopeAr: "إجراءات التصوير الإشعاعي وحسابات Ug وIQI والكثافة.",
				scopeEn: "RT procedure rules, Ug, IQI placement, and density limits.",
				editionNoteAr: "راجع إصدار BPVC المعتمد.",
				editionNoteEn: "Verify BPVC edition."
			},
			{
				code: "ISO 17636-1 / -2",
				scopeAr: "التصوير بالفيلم (-1) والتصوير الرقمي DR/CR (-2).",
				scopeEn: "Film (-1) and digital (-2) RT weld examination.",
				editionNoteAr: "تُربط بمعايير القبول في ISO 10675.",
				editionNoteEn: "Paired with ISO 10675."
			},
			{
				code: "IAEA Safety SSG-11",
				scopeAr: "الوقاية الإشعاعية في التصوير الصناعي.",
				scopeEn: "Radiation safety in industrial radiography.",
				editionNoteAr: "مرجع تنظيمي للسلامة والطوارئ.",
				editionNoteEn: "Core safety & emergency reference."
			}
		],
		references: [
			{
				title: "ASNT Nondestructive Testing Handbook, Vol. 4: Radiographic Testing",
				authorOrBody: "ASNT",
				relevanceAr: "الفيزياء والأفلام والتصوير الرقمي.",
				relevanceEn: "Definitive RT physics, film, and digital guide."
			},
			{
				title: "ASM Handbook, Vol. 17",
				authorOrBody: "ASM International",
				relevanceAr: "تفسير العيوب والمقارنة مع الطرق الأخرى.",
				relevanceEn: "Defect interpretation and NDE comparisons."
			},
			{
				title: "Handbook of Advanced Nondestructive Evaluation",
				authorOrBody: "Ida & Meyendorf (Eds.)",
				relevanceAr: "مقدمة للتصوير الرقمي وCT الصناعي.",
				relevanceEn: "Modern digital radiography and industrial CT."
			}
		],
		glossary: [
			{
				termEn: "Half-Value Layer (HVL)",
				termAr: "طبقة نصف السمك",
				definitionAr: "سماكة المادة التي تخفض شدة الإشعاع إلى النصف.",
				definitionEn: "Thickness of shielding reducing beam intensity by 50%."
			},
			{
				termEn: "Geometric Unsharpness (Ug)",
				termAr: "عدم الوضوح الهندسي",
				definitionAr: "ظل حافة الصورة الناتج عن كبر حجم البؤرة وقرب المصدر من الفيلم.",
				definitionEn: "Edge blur caused by finite source size and shot geometry."
			},
			{
				termEn: "IQI (Penetrameter)",
				termAr: "مؤشر جودة الصورة",
				definitionAr: "أداة قياس حساسية التباين والوضوح في الصورة الإشعاعية.",
				definitionEn: "Device verifying radiographic contrast and definition sensitivity."
			}
		],
		capstoneProject: {
			titleAr: "مشروع تخرج: خطة تصوير إشعاعي وسلامة لخط أنابيب 12 بوصة (Ir-192)",
			titleEn: "Capstone: RT Shooting & Radiation Safety Plan for 12\" Pipe (Ir-192)",
			briefAr: "صمم خطة تصوير DWDI/DWSI تشمل عدد التعريضات، حساب Ug، اختيار IQI، حساب الكثافة وزمن التعرض، وخريطة المنطقة الآمنة.",
			briefEn: "Produce a pipe RT technique sheet with shot count, Ug, IQI wire, exposure calculation, and surveyed exclusion zone map.",
			deliverablesAr: [
				"بطاقة تقنية التصوير",
				"جدول حسابات التعرض والجرعة",
				"خطة طوارئ انحشار المصدر"
			],
			deliverablesEn: [
				"RT technique sheet",
				"Exposure & dose-rate worksheet",
				"Stuck-source emergency checklist"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أي تفاعل يسود عند طاقات أشعة جاما المتوسطة (0.5–1.5 MeV) ويؤدي لتدهور التباين؟",
				promptEn: "Which interaction dominates mid-energy gamma rays and degrades contrast via scatter?",
				optionsAr: [
					"الكهروضوئي",
					"تشتت كومبتون",
					"إنتاج الأزواج",
					"الحيود الصوتي"
				],
				optionsEn: [
					"Photoelectric effect",
					"Compton scattering",
					"Pair production",
					"Acoustic diffraction"
				],
				correctIndex: 1,
				answerAr: "تشتت كومبتون (Compton Scattering).",
				answerEn: "Compton scattering."
			},
			{
				type: "numeric",
				promptAr: "احسب Ug إذا كان F = 2 mm وt = 20 mm وd = 400 mm.",
				promptEn: "Calculate Ug for F = 2 mm, t = 20 mm, d = 400 mm.",
				answerAr: "Ug = (2 × 20) / 400 = 0.10 mm.",
				answerEn: "0.10 mm."
			},
			{
				type: "essay",
				promptAr: "اذكر أهم مزايا التصوير الرقمي DR مقارنة بالفيلم التقليدي ومخاطره التشغيلية.",
				promptEn: "Summarize key advantages and operational cautions of DR over film RT.",
				answerAr: "DR أسرع ويلغي المواد الكيميائية ويوفر مدى ديناميكياً عالياً وتكبيراً فورياً، لكنه يحتاج معايرة منتظمة وضبط نسبة SNR/SRb وحماية الكاشف من الإشعاع المرتفع.",
				answerEn: "DR removes wet chemistry, cuts exposure time, and enables instant digital enhancement, while requiring DDA calibration, SNR/SRb checks, and dose-limit protection."
			}
		],
		technicalReviewNoteAr: "لا يُمارس التصوير الإشعاعي إلا بواسطة طاقم مرخص وضمن خطة أمان إشعاعي معتمدة من الجهة الرقابية الوطنية.",
		technicalReviewNoteEn: "Industrial radiography must only be executed by licensed personnel under approved radiation safety oversight."
	},
	"book-et": {
		bookId: "book-et",
		priorityTier: 1,
		auditGapLabelAr: "أولوية قصوى · تعميق مستوى الممانعة وتطبيقات الأنابيب",
		auditGapLabelEn: "Priority 1 · Deepen impedance plane & tubing analysis",
		targetStudyHours: 24,
		learningObjectivesAr: [
			"اشتقاق وتطبيق معادلة عمق الاختراق (Skin Depth) وتفسير أثر التردد والتوصيلية والنفاذية.",
			"التمييز بين المجسات المطلقة والتفاضلية ومجسات الأنابيب وحساب Fill Factor.",
			"تحليل منحنيات مستوى الممانعة وزوايا الطور لفصل Lift-off عن العيوب الحقيقية."
		],
		learningObjectivesEn: [
			"Apply skin-depth equations relating frequency, conductivity, and magnetic permeability.",
			"Select absolute, differential, and bobbin probes and compute fill factor.",
			"Interpret impedance-plane phase angles to discriminate lift-off from genuine flaws."
		],
		deepTopics: [
			{
				id: "et-skin",
				titleAr: "الاشتقاق الرياضي لعمق الاختراق (δ)",
				titleEn: "Skin Depth Derivation & Attenuation",
				priority: "core",
				summaryAr: "يتناقص التيار الدوامي أسياً مع العمق؛ عند عمق 1δ تهبط الكثافة إلى ~37%، وعند 3δ تهبط إلى ~5%.",
				summaryEn: "Current density decays exponentially; depth δ reduces amplitude to 1/e (~37%), and 3δ leaves ~5%.",
				formulaLatex: "\\delta = \\frac{1}{\\sqrt{\\pi f \\mu_0 \\mu_r \\sigma}}"
			},
			{
				id: "et-params",
				titleAr: "تأثير التردد والتوصيلية والنفاذية",
				titleEn: "Frequency, Conductivity & Permeability",
				priority: "core",
				summaryAr: "زيادة التردد تقلل الاختراق وتزيد الحساسية للشروخ السطحية؛ الفولاذ المغناطيسي ذو النفاذية العالية يعيق اختراق ET التقليدي.",
				summaryEn: "Higher frequency shrinks skin depth for surface sensitivity; high permeability in carbon steel sharply limits conventional ET penetration."
			},
			{
				id: "et-probes",
				titleAr: "أنواع المجسات واستخداماتها",
				titleEn: "Probe Architectures (Bobbin, Pancake, ECA)",
				priority: "core",
				summaryAr: "Bobbin للأنابيب غير الحديدية؛ Pancake للشروخ القصيرة؛ المصفوفات (ECA) للمسح السريع وتصوير C-Scan.",
				summaryEn: "Bobbin for fast ID/OD tube screening; pancake/rotary for tight cracks; ECA arrays for wide C-scan mapping."
			},
			{
				id: "et-absdiff",
				titleAr: "Absolute vs. Differential Probes",
				titleEn: "Absolute vs. Differential Coil Modes",
				priority: "core",
				summaryAr: "المطلق يكشف التآكل المتدرج وتغير التوصيلية؛ التفاضلي يتجاهل التغيرات البطيئة ويعظم الإشارات المفاجئة (الشروخ والحفر).",
				summaryEn: "Absolute detects gradual thinning and alloy shifts; differential suppresses drift and highlights abrupt pits/cracks."
			},
			{
				id: "et-imp",
				titleAr: "تحليل مستوى الممانعة بالتفصيل",
				titleEn: "Impedance Plane Analysis",
				priority: "core",
				summaryAr: "يمثل المحور الأفقي المقاومة (R) والرأس المفاعلة الحثية (X_L = ωL) حيث تتغير النقطة حسب العيب ونوع المعدن.",
				summaryEn: "Plots real resistance (R) against inductive reactance (X_L) as a normalized vector locus."
			},
			{
				id: "et-phase",
				titleAr: "تحليل زاوية الطور (Phase Angle)",
				titleEn: "Phase Lag & Depth Estimation",
				priority: "core",
				summaryAr: "كلما كان العيب أعمق داخل الجدار ازداد تأخر الطور (حوالي 57°/δ نظرياً)؛ ما يميز العيوب الداخلية (ID) عن الخارجية (OD).",
				summaryEn: "Phase lags linearly with depth (~57°/δ theoretical), allowing separation of ID vs. OD flaws and wall-loss percent."
			},
			{
				id: "et-lift",
				titleAr: "Lift-off وEdge Effect",
				titleEn: "Lift-off & Edge Effect Control",
				priority: "applied",
				summaryAr: "تُضبط زاوية الدوران لوضع خط الـ Lift-off أفقياً لتمييزه بوضوح عن إشارات الشروخ المائلة.",
				summaryEn: "Rotate screen phase so lift-off tracks horizontally, cleanly separating coating variations from cracks."
			},
			{
				id: "et-fill",
				titleAr: "معامل الملء (Fill Factor)",
				titleEn: "Fill Factor (η)",
				priority: "applied",
				summaryAr: "نسبة مساحة مقطع المسبار لمساحة الأنبوب الداخلية؛ كلما اقترب من 1.0 (عادة ≥0.75) زادت الحساسية.",
				summaryEn: "Ratio of coil area to tube ID area; keeping η close to 0.75–0.90 maximizes flaw signal-to-noise ratio.",
				formulaLatex: "\\eta = \\left(\\frac{d_{\\text{coil}}}{d_{\\text{tube,ID}}}\\right)^2"
			},
			{
				id: "et-tube",
				titleAr: "فحص أنابيب المبادلات الحرارية",
				titleEn: "Heat Exchanger Tubing & Support Plates",
				priority: "applied",
				summaryAr: "تُستخدم تقنية المزج متعدد الترددات (Multi-frequency Mix) لقمع إشارة ألواح التثبيت (Baffle/TSP) وكشف الشروخ تحتها.",
				summaryEn: "Multi-frequency mixing cancels support-plate (TSP) signals to reveal underlying corrosion and cracking."
			},
			{
				id: "et-sort",
				titleAr: "فرز المواد وقياس التوصيلية (%IACS)",
				titleEn: "Alloy Sorting & %IACS Conductivity",
				priority: "applied",
				summaryAr: "يميز الفحص الدوامي بين السبائك وحالات المعالجة الحرارية (مثل ألومنيوم 2024 vs. 6061) عبر قياس %IACS.",
				summaryEn: "Rapidly sorts alloys and heat-treat conditions via calibrated %IACS conductivity readings."
			},
			{
				id: "et-cal",
				titleAr: "المعايرة وReference Standards",
				titleEn: "Calibration & Reference Standards",
				priority: "applied",
				summaryAr: "يجب أن تكون قطعة المعايرة من نفس السبيكة والقطر والسماكة (مثل أنبوب ASME SB-163 بثقوب 20/40/60/80/100% TW).",
				summaryEn: "Reference standards must match alloy, OD, and wall thickness with calibrated flat-bottom holes or through-holes."
			},
			{
				id: "et-interp",
				titleAr: "تفسير الإشارات والتمييز عن التغيرات الهندسية",
				titleEn: "Signal Classification & False Calls",
				priority: "applied",
				summaryAr: "فصل الانبعاج (Dent) وتغيّر القطر والـ Rolling عن الشروخ المحيطية والطولية الحقيقية.",
				summaryEn: "Distinguish dents, tube-sheet transitions, and geometric drift from genuine OD/ID pitting and cracks."
			}
		],
		equations: [{
			titleAr: "عمق الاختراق القياسي ومعامل الملء",
			titleEn: "Standard Depth of Penetration & Fill Factor",
			latex: "\\delta = \\frac{1}{\\sqrt{\\pi f \\mu_0 \\mu_r \\sigma}}, \\qquad \\eta = \\left(\\frac{d_c}{d_i}\\right)^2",
			assumptionsAr: "موصل شبه لانهائي متجانس؛ تتغير القيمة عند الأجسام الرقيقة جداً أو السبائك غير المتجانسة.",
			assumptionsEn: "Semi-infinite isotropic conductor; thin walls cause backside reflection shifts.",
			symbols: [
				{
					symbol: "δ",
					meaningAr: "عمق الاختراق القياسي (37%)",
					meaningEn: "Standard skin depth (1/e)",
					unit: "m"
				},
				{
					symbol: "f",
					meaningAr: "التردد التشغيلي",
					meaningEn: "Test frequency",
					unit: "Hz"
				},
				{
					symbol: "μ_r",
					meaningAr: "النفاذية النسبية",
					meaningEn: "Relative permeability",
					unit: "—"
				},
				{
					symbol: "σ",
					meaningAr: "التوصيلية الكهربائية",
					meaningEn: "Electrical conductivity",
					unit: "S/m"
				},
				{
					symbol: "η",
					meaningAr: "معامل الملء",
					meaningEn: "Fill factor",
					unit: "—"
				}
			]
		}],
		workedExamples: [{
			titleAr: "مقارنة عمق الاختراق بين النحاس و316L SS عند 100 kHz",
			titleEn: "Skin Depth: Copper vs. 316L Stainless at 100 kHz",
			problemAr: "احسب δ عند f = 100 kHz للنحاس (σ = 5.8×10⁷ S/m) ولفولاذ 316L SS (σ = 1.35×10⁶ S/m) مع μ_r = 1.",
			problemEn: "Calculate δ at 100 kHz for copper (σ = 5.8×10⁷ S/m) and 316L SS (σ = 1.35×10⁶ S/m), μ_r = 1.",
			stepsAr: [
				"π × 10⁵ × (4π × 10⁻⁷) = 0.3948.",
				"للنحاس: δ = 1 / √(0.3948 × 5.8×10⁷) = 1 / 4785 = 0.209 mm.",
				"لـ 316L SS: δ = 1 / √(0.3948 × 1.35×10⁶) = 1 / 730 = 1.37 mm."
			],
			stepsEn: [
				"π f µ₀ = 0.3948.",
				"Copper: δ = 1 / √(0.3948 × 5.8×10⁷) = 0.209 mm.",
				"316L SS: δ = 1 / √(0.3948 × 1.35×10⁶) = 1.37 mm."
			],
			resultAr: "النحاس: 0.21 mm · 316L SS: 1.37 mm (الاختراق أعمق بنحو 6.5× في الستانلس).",
			resultEn: "Cu: 0.21 mm · 316L SS: 1.37 mm (~6.5× deeper penetration in lower-conductivity SS)."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "إذا كان قطر المسبار 16 mm والقطر الداخلي للأنبوب 20 mm، احسب معامل الملء.",
				promptEn: "Find fill factor for a 16 mm coil inside a 20 mm ID tube.",
				hintAr: "η = (16/20)².",
				hintEn: "Apply η = (dc/di)².",
				solutionAr: "η = 0.8² = 0.64 (64%).",
				solutionEn: "η = 0.64 (64%)."
			},
			{
				level: "intermediate",
				promptAr: "ماذا يحدث لعمق الاختراق عند زيادة التردد 4 أضعاف؟",
				promptEn: "What happens to skin depth if frequency increases 4×?",
				hintAr: "δ ∝ 1/√f.",
				hintEn: "δ scales as 1/√f.",
				solutionAr: "ينخفض إلى النصف.",
				solutionEn: "It halves (50%)."
			},
			{
				level: "advanced",
				promptAr: "أي تردد تقريبي يُختار لضبط f₉₀ لأنبوب غير مغناطيسي سماكته t = 1.5 mm وσ = 1.35×10⁶ S/m؟",
				promptEn: "Estimate f₉₀ where δ ≈ t (1.5 mm) for 316L SS (σ = 1.35×10⁶ S/m).",
				hintAr: "اضبط δ = 0.0015 m وحل للمتغير f.",
				hintEn: "Invert the skin-depth formula for f.",
				solutionAr: "f ≈ 1 / (π μ₀ σ t²) ≈ 83 kHz.",
				solutionEn: "f ≈ 83 kHz."
			}
		],
		labProtocol: {
			titleAr: "تجربة معملية: معايرة Bobbin 100% TW وتطبيق Mix لإزالة أثر البافل",
			titleEn: "Lab Protocol: Bobbin Phase Calibration & Dual-Frequency TSP Mix",
			objectiveAr: "ضبط طور 100% TW عند 40° وقمع إشارة لوح التثبيت باستخدام قناة Mix.",
			objectiveEn: "Set 100% TW through-hole phase at 40° and suppress support-plate signal via Mix.",
			equipmentAr: [
				"جهاز ET رقمي متعدد التردد",
				"مسبار Bobbin تفاضلي",
				"أنبوب معايرة ASME بثقوب 20–100% TW وحلقة TSP"
			],
			equipmentEn: [
				"Multi-frequency ET instrument",
				"Differential bobbin probe",
				"ASME tubing cal standard with TSP ring"
			],
			stepsAr: [
				"سحب المسبار وضبط ترددين (مثال f₁ و0.5f₁).",
				"تدوير الطور لثقب 100% TW عند 40°.",
				"تكوين معادلة Mix لقمع إشارة حلقة البافل.",
				"تقييم أعماق الثقوب المرجعية بناءً على منحنى الطور."
			],
			stepsEn: [
				"Pull probe at primary and auxiliary frequencies.",
				"Rotate 100% TW hole phase to ~40°.",
				"Apply dual-frequency Mix to null the TSP ring.",
				"Record phase-vs.-depth curve for OD/ID sizing."
			],
			interpretationAr: "قراءة الطور تحدد هل الفقدان داخلي (ID) أم خارجي (OD) ونسبة الفقدان في الجدار.",
			interpretationEn: "Phase angle separates ID from OD loss and maps estimated % wall loss.",
			acceptanceNoteAr: "تُضبط حدود القبول/السد (Plugging Limit) وفق مواصفة المالك والكود الحاكم.",
			acceptanceNoteEn: "Tube plugging limits depend on owner specification and heat-exchanger code."
		},
		standardsScope: [{
			code: "ASME Sec V Art 8",
			scopeAr: "فحص الأنابيب غير المغناطيسية والمبادلات الحرارية بـ ET.",
			scopeEn: "ET examination of non-ferromagnetic tubing.",
			editionNoteAr: "تحقق من متطلبات f₉₀ ومعايرة القياس.",
			editionNoteEn: "Check f₉₀ and mix rules per edition."
		}, {
			code: "ISO 15549",
			scopeAr: "المبادئ العامة لفحص التيارات الدوامية.",
			scopeEn: "General principles for eddy current testing.",
			editionNoteAr: "مرجع دولي لضبط المجسات والأجهزة.",
			editionNoteEn: "International baseline standard."
		}],
		references: [{
			title: "ASNT Nondestructive Testing Handbook, Vol. 5: Electromagnetic Testing",
			authorOrBody: "ASNT",
			relevanceAr: "مرجع متعمق في مستوى الممانعة وتصميم المجسات.",
			relevanceEn: "Authoritative ET reference."
		}, {
			title: "NPTEL Course: Non-Destructive Testing (IIT Madras)",
			authorOrBody: "IIT Madras / NPTEL",
			relevanceAr: "محاضرات جامعية تغطي ET وUT وRT.",
			relevanceEn: "University-level lecture syllabus."
		}],
		glossary: [
			{
				termEn: "Skin Depth (δ)",
				termAr: "عمق الاختراق القياسي",
				definitionAr: "العمق الذي تنخفض عنده كثافة التيار الدوامي إلى 37% من قيمتها السطحية.",
				definitionEn: "Depth at which eddy current density drops to 37% (1/e) of surface value."
			},
			{
				termEn: "Lift-off",
				termAr: "مسافة الرفع",
				definitionAr: "الفجوة بين المسبار وسطح المعدن بسبب طلاء أو عدم استواء.",
				definitionEn: "Probe-to-surface spacing altering inductive coupling."
			},
			{
				termEn: "Fill Factor",
				termAr: "معامل الملء",
				definitionAr: "مربع نسبة قطر المسبار إلى القطر الداخلي للأنبوب.",
				definitionEn: "Squared ratio of coil diameter to tube inner diameter."
			}
		],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: تحليل خريطة أنابيب مبادل حراري (50 أنبوب)",
			titleEn: "Capstone: Tubing Inspection Plan for a 50-Tube Heat Exchanger",
			briefAr: "اختر التردد الأساسي والمساعد ونوع المسبار وجدول المعايرة وخطة قرار سد الأنابيب (Plugging Criteria).",
			briefEn: "Specify probe, primary/mix frequencies, calibration standard, and plugging disposition table.",
			deliverablesAr: [
				"حسابات عمق الاختراق وFill Factor",
				"منحنى طور-عمق افتراضي",
				"نموذج تقرير Tubesheet Map"
			],
			deliverablesEn: [
				"Skin depth & fill-factor sheet",
				"Phase-vs.-depth chart",
				"Sample tubesheet report"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أي مجس يُفضّل لكشف تآكل تدريجي بطيء على امتداد أنبوب؟",
				promptEn: "Which probe mode best detects gradual wall thinning along a tube?",
				optionsAr: [
					"تفاضلي",
					"مطلق (Absolute)",
					"مسبار PT",
					"مسبار غمر"
				],
				optionsEn: [
					"Differential",
					"Absolute",
					"PT probe",
					"Immersion probe"
				],
				correctIndex: 1,
				answerAr: "المطلق (Absolute) لأن التفاضلي يُخمد التغيرات البطيئة.",
				answerEn: "Absolute mode; differential cancels gradual changes."
			},
			{
				type: "numeric",
				promptAr: "احسب معامل الملء إذا كان d_coil = 18 mm وd_ID = 20 mm.",
				promptEn: "Compute fill factor for d_coil = 18 mm, d_ID = 20 mm.",
				answerAr: "(18/20)² = 0.81 (81%).",
				answerEn: "0.81 (81%)."
			},
			{
				type: "essay",
				promptAr: "اشرح كيف يُستخدم الطور لفصل الشق الخارجي (OD) عن الداخلي (ID).",
				promptEn: "Explain how phase angle separates OD from ID tube flaws.",
				answerAr: "تستغرق التيارات الدوامية زمناً أطول للوصول للسطح الخارجي مما ينتج تأخراً أكبر في زاوية الطور مقارنة بالعيب الداخلي القريب من المسبار.",
				answerEn: "Eddy currents reach the OD later than the ID, creating a measurable phase lag proportional to wall depth."
			}
		],
		technicalReviewNoteAr: "تأكد من استخدام سبيكة مرجعية مطابقة لخامة الأنبوب (لا تستخدم أنبوباً كربونياً لمعايرة ستانلس).",
		technicalReviewNoteEn: "Always calibrate on matching alloy, OD, and wall thickness."
	},
	"book-vt": {
		bookId: "book-vt",
		priorityTier: 1,
		auditGapLabelAr: "أولوية قصوى · يحتاج أدوات قياس اللحام وتوثيق التقارير",
		auditGapLabelEn: "Priority 1 · Expand weld gauges, RVI & reporting",
		targetStudyHours: 16,
		learningObjectivesAr: [
			"تحديد شروط الإضاءة وزاوية ومسافة الرؤية وحدّة الإبصار وفق المعايير الحاكمة.",
			"قياس أبعاد اللحام (حلق اللحام، الساق، Undercut، Hi-Lo، التقوية) بأدوات القياس الهندسية.",
			"التمييز بين الفحص البصري أثناء التصنيع وأثناء الخدمة واستخدام Borescope وVideoscope."
		],
		learningObjectivesEn: [
			"Verify illumination, viewing distance/angle, and visual acuity requirements.",
			"Measure weld dimensions (throat, leg, undercut, Hi-Lo, reinforcement) using weld gauges.",
			"Contrast fabrication vs. in-service VT and execute Remote Visual Inspection (RVI)."
		],
		deepTopics: [
			{
				id: "vt-def",
				titleAr: "تصنيف عيوب اللحام الظاهرية",
				titleEn: "Surface Weld Discontinuity Taxonomy",
				priority: "core",
				summaryAr: "تشمل الشروخ السطحية، المسامية الظاهرة، القطع السفلي (Undercut)، التراكب (Overlap)، ونقص الامتلاء.",
				summaryEn: "Surface cracks, surface porosity, undercut, overlap, arc strikes, spatter, and incomplete fill."
			},
			{
				id: "vt-dim",
				titleAr: "قياس أبعاد اللحام",
				titleEn: "Weld Dimensional Metrology",
				priority: "core",
				summaryAr: "التحقق من طول الساق، الحلق الفعال، زاوية الشطف، فجوة الجذر، وارتفاع التاج.",
				summaryEn: "Measure fillet leg/throat size, bevel angle, root opening, Hi-Lo, and crown height."
			},
			{
				id: "vt-gauge",
				titleAr: "أدوات القياس (Bridge Cam, Hi-Lo, Fillet Gauge)",
				titleEn: "Weld Inspection Gauges & Usage",
				priority: "applied",
				summaryAr: "استخدام مقاييس Bridge Cam لقياس Undercut والحلق؛ مقياس Hi-Lo لعدم المحاذاة؛ ومقياس Fillet لحساب حجم اللحام.",
				summaryEn: "Bridge Cam, Hi-Lo, fillet weld gauge, welding ruler, and pit depth gauges."
			},
			{
				id: "vt-scope",
				titleAr: "استخدام Borescope وVideoscope",
				titleEn: "Borescopes & Videoscopes",
				priority: "applied",
				summaryAr: "تسمح المنظار الليفية والرقمية بفحص الجذور الداخلية للأنابيب والتوربينات والأوعية ذات الفتحات الضيقة.",
				summaryEn: "Rigid/flexible fiberscopes and articulating videoscopes inspect inaccessible internal weld roots and bores."
			},
			{
				id: "vt-rvi",
				titleAr: "الفحص البصري عن بُعد (RVI)",
				titleEn: "Remote Visual Inspection (RVI)",
				priority: "applied",
				summaryAr: "يستخدم كاميرات الزحف والدرون والقياسات ثلاثية الأبعاد (Stereo Phase) مع توثيق معايرة العدسة.",
				summaryEn: "Crawlers, drones, and stereo-measurement cameras requiring target calibration before sizing."
			},
			{
				id: "vt-photo",
				titleAr: "توثيق العيوب بالصور القياسية",
				titleEn: "Standardized Defect Photography",
				priority: "applied",
				summaryAr: "يجب تضمين مسطرة قياس (Scale) ومعرف القطعة وإضاءة دون انعكاس مبهر (Glare).",
				summaryEn: "Include calibrated scale bar, weld ID tag, overview + macro shots, and glare-free lighting."
			},
			{
				id: "vt-rep",
				titleAr: "إعداد تقارير VT كاملة التتبع",
				titleEn: "VT Inspection Report Documentation",
				priority: "applied",
				summaryAr: "توثيق رقم اللحام، اسم اللحام، قراءة lux الفعلية، رقم أداة القياس ومعايرتها، وصور قبل/بعد الإصلاح.",
				summaryEn: "Log weld ID, welder stamp, lux meter reading, gauge calibration ID, and before/after repair evidence."
			},
			{
				id: "vt-acc",
				titleAr: "التقييم طبقاً لمعايير القبول",
				titleEn: "Visual Acceptance Criteria Application",
				priority: "core",
				summaryAr: "أمثلة تطبيقية لمقارنة عمق القطع السفلي والانحراف وعدم الامتلاء ضد جداول AWS D1.1 / ASME B31.3.",
				summaryEn: "Apply undercut, mismatch, and crack zero-tolerance checks per AWS D1.1 / ASME B31.3."
			},
			{
				id: "vt-fab",
				titleAr: "الفحص أثناء التصنيع vs. أثناء الخدمة",
				titleEn: "Fabrication VT vs. In-Service VT",
				priority: "core",
				summaryAr: "التصنيع يركز على المحاذاة والشطف وجودة الجذر؛ الخدمة تركز على التآكل والتنقر والتشوه والشروخ الكلالية.",
				summaryEn: "Fabrication monitors fit-up, root, and cap; in-service targets corrosion, pitting, bulging, and fatigue cracks."
			},
			{
				id: "vt-pipe",
				titleAr: "تطبيقات VT في خطوط الأنابيب وأوعية الضغط",
				titleEn: "Pipeline & Pressure-Vessel VT Cases",
				priority: "applied",
				summaryAr: "تفتيش فوهات التوصيل (Nozzles)، الفلنجات، الحوامل، وعزل الأنابيب لمؤشرات CUI.",
				summaryEn: "Inspect nozzles, gasket faces, supports, weld toes, and insulation jacketing for CUI signs."
			}
		],
		equations: [{
			titleAr: "العلاقة الهندسية بين ساق وحلق لحام الزاوية المتساوي",
			titleEn: "Equal-Leg Fillet Weld Throat Relation",
			latex: "a = 0.707 \\cdot z, \\qquad z = 1.414 \\cdot a",
			assumptionsAr: "لحام زاوية متساوي الساقين ومسطح الوجه (دون تقعّر أو تحدّب مفرط).",
			assumptionsEn: "Flat-faced equal-leg fillet weld geometry.",
			symbols: [{
				symbol: "a",
				meaningAr: "طول الحلق النظري",
				meaningEn: "Theoretical throat",
				unit: "mm"
			}, {
				symbol: "z",
				meaningAr: "طول ساق اللحام",
				meaningEn: "Fillet leg size",
				unit: "mm"
			}]
		}],
		workedExamples: [{
			titleAr: "حساب الحلق النظري للحام زاوية ساقه 8 mm",
			titleEn: "Theoretical Throat of an 8 mm Fillet Weld",
			problemAr: "يُطلب فحص لحام زاوية متساوي الساقين بطول ساق z = 8 mm. احسب الحلق النظري a.",
			problemEn: "Verify theoretical throat for an equal-leg fillet weld with leg size z = 8 mm.",
			stepsAr: ["a = 0.707 × 8 = 5.66 mm."],
			stepsEn: ["a = 0.707 × 8 = 5.66 mm."],
			resultAr: "a ≈ 5.7 mm.",
			resultEn: "a ≈ 5.7 mm."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "ما هي القيمة الدنيا الشائعة للإضاءة والمسافة والزاوية في VT المباشر وفق ASME V Art. 9؟",
				promptEn: "State typical minimum illumination, max distance, and min angle for direct VT per ASME V Art. 9.",
				hintAr: "راجع قيم lux وin وdeg.",
				hintEn: "Check lux, inches, and degrees.",
				solutionAr: "1076 lux (100 fc)، مسافة ≤ 24 in (610 mm)، زاوية ≥ 30°.",
				solutionEn: "1076 lux (100 fc), distance ≤ 24 in (610 mm), angle ≥ 30°."
			},
			{
				level: "intermediate",
				promptAr: "إذا كان الحلق المطلوب 7 mm، فكم يجب أن يكون طول الساق المتساوي؟",
				promptEn: "If required throat is 7 mm, what equal leg size z is needed?",
				hintAr: "z = 1.414 × a.",
				hintEn: "Apply z = 1.414 × a.",
				solutionAr: "z = 1.414 × 7 = 9.9 mm ≈ 10 mm.",
				solutionEn: "z ≈ 9.9–10 mm."
			},
			{
				level: "advanced",
				promptAr: "اذكر خطوات توثيق حفرة تآكل (Pit) عمقها 2.4 mm في أنبوب.",
				promptEn: "List required documentation steps for a 2.4 mm corrosion pit on a pipe.",
				hintAr: "القياس + الصورة + الإحداثي.",
				hintEn: "Depth gauge + scale photo + grid ID.",
				solutionAr: "تنظيف الحفرة، قياس العمق بـ Pit Gauge، التقاط صورة بمسطرة مرجعية، تحديد الموقع من نقطة مرجع (TML)، وتدوين رقم الأداة المعايرة.",
				solutionEn: "Clean pit, measure with calibrated pit gauge, capture scaled photo, record TML grid coordinate, and reference gauge ID."
			}
		],
		labProtocol: {
			titleAr: "تجربة معملية: فحص وتوثيق عينة لحام بمقياس Bridge Cam وHi-Lo",
			titleEn: "Lab Protocol: Weld Profile Inspection Using Bridge Cam & Hi-Lo",
			objectiveAr: "توثيق شروط الرؤية وقياس الساق والتاج والـ Undercut وعدم المحاذاة.",
			objectiveEn: "Verify lux/angle/distance and measure leg, crown, undercut, and Hi-Lo.",
			equipmentAr: [
				"مقياس إضاءة Lux",
				"مقياس Bridge Cam",
				"مقياس Hi-Lo",
				"مقياس Fillet",
				"بطاقة حدة إبصار Jaeger J1/J2"
			],
			equipmentEn: [
				"Lux meter",
				"Bridge Cam gauge",
				"Hi-Lo gauge",
				"Fillet weld gauge",
				"Jaeger near-vision chart"
			],
			stepsAr: [
				"سجل شدة الإضاءة عند سطح اللحام.",
				"قِس عدم المحاذاة قبل اللحام وبعده.",
				"حدد مواقع أكبر Undercut والتقوية.",
				"ارسم تقريراً مصوراً بالمسطرة المرجعية."
			],
			stepsEn: [
				"Log lux reading at the weld surface.",
				"Measure Hi-Lo mismatch.",
				"Locate worst undercut and crown height.",
				"Compile scaled photo log and disposition."
			],
			interpretationAr: "تجنب الاعتماد على التقدير البصري المجرد للأعماق — قِس دائماً بمقياس معاير.",
			interpretationEn: "Never estimate pit/undercut depth by eye alone; verify with calibrated gauges.",
			acceptanceNoteAr: "راجع جدول القبول الخاص بالكود (مثل AWS D1.1 Table 8.1 أو ASME B31.3 Table 341.3.2).",
			acceptanceNoteEn: "Cross-check against governing code acceptance tables (edition-specific)."
		},
		standardsScope: [{
			code: "ASME Sec V Art 9",
			scopeAr: "شروط الفحص البصري المباشر وعن بُعد والإضاءة.",
			scopeEn: "Direct & remote VT procedure requirements.",
			editionNoteAr: "راجع إصدار BPVC المعتمد.",
			editionNoteEn: "Verify contractual BPVC edition."
		}, {
			code: "ISO 17637",
			scopeAr: "الفحص البصري لوصلات اللحام الانصهارية.",
			scopeEn: "Visual testing of fusion-welded joints.",
			editionNoteAr: "مرتبطة بمعايير القبول في ISO 5817.",
			editionNoteEn: "Paired with ISO 5817."
		}],
		references: [{
			title: "ASNT Nondestructive Testing Handbook, Vol. 9: Visual Testing",
			authorOrBody: "ASNT",
			relevanceAr: "أساسيات البصريات وRVI والأدوات.",
			relevanceEn: "Visual optics, RVI, and weld tooling."
		}, {
			title: "Handbook of Nondestructive Evaluation",
			authorOrBody: "Charles J. Hellier",
			relevanceAr: "تطبيقات الفحص البصري الميدانية.",
			relevanceEn: "Field VT best practices."
		}],
		glossary: [
			{
				termEn: "Undercut",
				termAr: "القطع السفلي",
				definitionAr: "أخدود محفور عند حافة اللحام يقلل المقطع الحامل ويزيد تركيز الإجهاد.",
				definitionEn: "Groove melted into base metal at weld toe causing stress concentration."
			},
			{
				termEn: "Hi-Lo (Mismatch)",
				termAr: "عدم المحاذاة الرأسية",
				definitionAr: "فرق الارتفاع بين سطحَي القطعتين الملحومتين.",
				definitionEn: "Offset/misalignment between abutting weld surfaces."
			},
			{
				termEn: "Jaeger J1 / J2",
				termAr: "اختبار حدة الإبصار القريب",
				definitionAr: "بطاقة قياس قدرة المفتش على قراءة الأحرف الدقيقة سنوياً.",
				definitionEn: "Annual near-vision acuity verification chart for inspectors."
			}
		],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: ملف فحص بصري كامل لخط لحام 5 وصلات",
			titleEn: "Capstone: Full VT Dossier for a 5-Weld Spool",
			briefAr: "صمم نموذج تقرير VT مع صور مشروحة وخريطة مواقع العيوب وقرار قبول/رفض مسبب.",
			briefEn: "Assemble a traceable VT dossier with lux verification, gauge readings, defect map, and dispositions.",
			deliverablesAr: [
				"نموذج تحقق شروط الرؤية",
				"جدول قياسات الأبعاد",
				"مقترح إصلاح لوصلة مرفوضة"
			],
			deliverablesEn: [
				"Lighting/acuity log",
				"Dimensional gauge sheet",
				"Repair recommendation for rejected weld"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أقل زاوية رؤية مسموحة عادة في VT المباشر وفق ASME V Art. 9 هي:",
				promptEn: "Typical minimum viewing angle in direct VT per ASME V Art. 9 is:",
				optionsAr: [
					"15°",
					"30°",
					"45°",
					"60°"
				],
				optionsEn: [
					"15°",
					"30°",
					"45°",
					"60°"
				],
				correctIndex: 1,
				answerAr: "30° عن السطح المفحوص.",
				answerEn: "30° from the inspected surface."
			},
			{
				type: "numeric",
				promptAr: "احسب الحلق النظري للحام زاوية متساوي الساق بطول 10 mm.",
				promptEn: "Find theoretical throat for a 10 mm equal-leg fillet weld.",
				answerAr: "0.707 × 10 = 7.07 mm.",
				answerEn: "7.07 mm."
			},
			{
				type: "essay",
				promptAr: "فرّق بين متطلبات الفحص البصري أثناء التصنيع وأثناء الخدمة.",
				promptEn: "Contrast fabrication VT priorities against in-service VT priorities.",
				answerAr: "يركز التصنيع على المحاذاة والشطف وخلو الجذر والتاج من الشروخ، بينما يركز الفحص أثناء الخدمة على تطور التآكل والتنقر والتشوه والكلال.",
				answerEn: "Fabrication emphasizes fit-up, profile, and weld flaws; in-service focuses on corrosion, pitting, deformation, and cracking."
			}
		],
		technicalReviewNoteAr: "يتطلب الفحص البصري فحصاً سنوياً معتمداً لحدة الإبصار القريب وتمييز الألوان وفق نظام تأهيل الشركة.",
		technicalReviewNoteEn: "Annual near-vision and color-perception verification are mandatory under personnel qualification schemes."
	}
};
//#endregion
//#region src/data/academicEnrichment/advancedMethods.ts
var ADVANCED_METHOD_ENRICHMENTS = {
	"book-paut-tofd": {
		bookId: "book-paut-tofd",
		priorityTier: 2,
		auditGapLabelAr: "أولوية ثانية · تعميق Focal Laws وTOFD Dead Zones وFMC/TFM",
		auditGapLabelEn: "Priority 2 · Deepen focal laws, dead zones & sizing",
		targetStudyHours: 30,
		learningObjectivesAr: [
			"تمييز مصفوفات Linear وMatrix وAnnular وحساب قوانين التأخير الإلكتروني للبؤرة والتوجيه.",
			"تفسير مخاطر Grating Lobes وSide Lobes وتنفيذ التحقق من العناصر النشطة والميزان الحساس (TCG).",
			"حساب المناطق الميتة (Dead Zones) وقياس الارتفاع والطول في TOFD ودمجه مع PAUT."
		],
		learningObjectivesEn: [
			"Compare linear, matrix, and annular arrays and compute electronic steering/focusing delay laws.",
			"Prevent grating/side lobes and perform element-activity checks and PAUT TCG calibration.",
			"Calculate TOFD dead zones, size flaw height/length, and combine PAUT+TOFD effectively."
		],
		deepTopics: [
			{
				id: "pt-1d2d",
				titleAr: "المصفوفات الخطية (1D) وثنائية الأبعاد (2D)",
				titleEn: "Linear (1D) vs. 2D Matrix Arrays",
				priority: "core",
				summaryAr: "توجّه 1D الحزمة في مستوى واحد؛ بينما تتيح 2D التوجيه ثلاثي الأبعاد والانحراف الجانبي (Skew).",
				summaryEn: "1D arrays steer in one plane; 2D matrix arrays electronically steer and focus in 3D including skew."
			},
			{
				id: "pt-types",
				titleAr: "أنواع المجسات: Linear وMatrix وAnnular",
				titleEn: "Linear, Matrix & Annular Probe Selection",
				priority: "core",
				summaryAr: "الحلقي (Annular) يركّز على العمق في التآكل والأنابيب السميكة؛ الخطي هو القياسي للحامات.",
				summaryEn: "Annular concentrates axially for thick-wall erosion; linear dominates weld sectorial scanning."
			},
			{
				id: "pt-laws",
				titleAr: "قوانين البؤرة (Focal Laws) رياضياً",
				titleEn: "Mathematical Focal Law Computation",
				priority: "core",
				summaryAr: "تُحسب إزاحة الزمن Δt لكل عنصر بحيث تصل جميع الجبهات الموجية إلى نقطة البؤرة في نفس اللحظة.",
				summaryEn: "Individual element firing delays compensate path-length deltas so all wavefronts interfere constructively at the focal point.",
				formulaLatex: "\\Delta t_n = \\frac{\\sqrt{(x_f - x_n)^2 + z_f^2} - R_0}{c}"
			},
			{
				id: "pt-steer",
				titleAr: "Beam Steering & Beam Focusing",
				titleEn: "Electronic Beam Steering & Focusing",
				priority: "core",
				summaryAr: "التوجيه يميل الحزمة بزوايا متعددة (S-Scan)؛ التركيز يضغط عرض الحزمة عند عمق محدد لرفع الدقة الجانبية.",
				summaryEn: "Linear delay ramps steer beams across angles (S-scan); parabolic ramps focus beam width at depth."
			},
			{
				id: "pt-lobes",
				titleAr: "Grating Lobes وSide Lobes",
				titleEn: "Grating Lobes & Side Lobe Artifacts",
				priority: "core",
				summaryAr: "تظهر فصوص التشتت الضارة إذا زاد تباعد العناصر (Pitch) عن نصف طول موجي أو عند زوايا توجيه كبيرة جداً.",
				summaryEn: "Unwanted secondary lobes emerge when pitch > λ/2 or steering exceeds the wedge’s safe window."
			},
			{
				id: "pt-cal",
				titleAr: "المعايرة والتحقق من النظام (System Verification)",
				titleEn: "Calibration & Dead-Element Checks",
				priority: "applied",
				summaryAr: "التحقق من سلامة كل عنصر، سرعة الصوت، تأخير الإسفين، ومعايرة TCG/ACG لجميع زوايا S-Scan.",
				summaryEn: "Verify active element integrity, velocity, wedge delay, and multi-angle TCG/ACG sensitivity."
			},
			{
				id: "pt-char",
				titleAr: "Probe Characterization",
				titleEn: "Probe & Beam Profile Characterization",
				priority: "applied",
				summaryAr: "تقييم استجابة التردد وعرض الحزمة والتباين المحوري باستخدام ثقوب مرجعية.",
				summaryEn: "Measure bandwidth, active aperture symmetry, and beam profile across depth."
			},
			{
				id: "pt-acq",
				titleAr: "Data Acquisition & Encoder Tracking",
				titleEn: "Encoded Data Acquisition & Dropouts",
				priority: "applied",
				summaryAr: "تحديد دقة خطوة الـ Encoder لضمان تغطية 100% ومراقبة نسبة الخطوط المفقودة (≤5%).",
				summaryEn: "Configure encoder step resolution and verify minimal missing scan lines (typically ≤5%)."
			},
			{
				id: "pt-views",
				titleAr: "تحليل S-Scan وB-Scan وC-Scan",
				titleEn: "Multi-View PAUT Image Interpretation",
				priority: "core",
				summaryAr: "الربط بين S-Scan (الزاوية والعمق) وC-Scan (الطول والموقع) لتحديد نوع العيب ثلاثي الأبعاد.",
				summaryEn: "Correlate S-scan depth/position with C-scan length and end-view projection."
			},
			{
				id: "tofd-dz",
				titleAr: "المناطق الميتة في TOFD (Dead Zones)",
				titleEn: "TOFD Lateral & Backwall Dead Zones",
				priority: "core",
				summaryAr: "تخفي الموجة الجانبية (LW) العيوب السطحية القريبة، ويخفي صدى الجدار الخلفي العيوب الملاصقة للجذر.",
				summaryEn: "Lateral wave duration masks near-surface flaws; backwall echo masks far-surface root flaws."
			},
			{
				id: "tofd-res",
				titleAr: "دقة التمييز قرب السطح (Near-Surface Resolution)",
				titleEn: "Near-Surface Resolution Optimization",
				priority: "applied",
				summaryAr: "تقليل المسافة بين المسبارين (PCS) ورفع التردد يقلص المنطقة الميتة السطحية.",
				summaryEn: "Higher frequency and tighter PCS shrink the lateral-wave dead zone."
			},
			{
				id: "tofd-size",
				titleAr: "قياس الارتفاع والطول (Height & Length Sizing)",
				titleEn: "TOFD Tip-Diffraction Height & Length Sizing",
				priority: "core",
				summaryAr: "يُحسب عمق طرف العيب من زمن الرحلة والهندسة، والطول باستخدام الأقواس الهيدروليكية/المكافئة (Hyperbolic Cursors).",
				summaryEn: "Diffracted tip arrival times compute accurate flaw height; parabolic cursors measure true length.",
				formulaLatex: "d = \\sqrt{\\left(\\frac{c\\,t}{2}\\right)^2 - S^2}"
			},
			{
				id: "pt-combo",
				titleAr: "دمج PAUT وTOFD في فحص اللحامات",
				titleEn: "Integrated PAUT + TOFD Workflow",
				priority: "applied",
				summaryAr: "يوفر TOFD قياس ارتفاع فائق الدقة بالحيود، بينما يغطي PAUT المناطق الميتة ويحدد الموقع العرضي بدقة.",
				summaryEn: "TOFD excels at fast through-wall height sizing; PAUT closes dead zones and pinpoints transverse offset."
			},
			{
				id: "pt-cases",
				titleAr: "دراسات حالة ومقارنة مع UT التقليدي",
				titleEn: "Industrial Cases vs. Conventional UT",
				priority: "applied",
				summaryAr: "رفع سرعة الفحص وقابلية التدقيق (Auditability) عبر الأرشفة الرقمية الكاملة.",
				summaryEn: "Demonstrate productivity, sizing repeatability, and permanent digital audit records vs. manual UT."
			}
		],
		equations: [{
			titleAr: "معادلة عمق طرف العيب في TOFD",
			titleEn: "TOFD Flaw Tip Depth Calculation",
			latex: "d = \\sqrt{\\left(\\frac{c\\,t}{2}\\right)^2 - S^2}",
			assumptionsAr: "عيب مستوٍ متمركز في المنتصف بين المسبارين المرسل والمستقبل على صفيحة مستوية.",
			assumptionsEn: "Mid-plane flaw equidistant between transmitter and receiver probes (PCS = 2S).",
			symbols: [
				{
					symbol: "d",
					meaningAr: "عمق طرف العيب من السطح",
					meaningEn: "Flaw tip depth",
					unit: "mm"
				},
				{
					symbol: "c",
					meaningAr: "سرعة الموجة الطولية",
					meaningEn: "Longitudinal wave speed",
					unit: "mm/µs"
				},
				{
					symbol: "t",
					meaningAr: "زمن الرحلة الكلي المقاس",
					meaningEn: "Measured transit time",
					unit: "µs"
				},
				{
					symbol: "S",
					meaningAr: "نصف المسافة بين المسبارين (PCS/2)",
					meaningEn: "Half probe center separation",
					unit: "mm"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب عمق طرف شرخ داخلي في فحص TOFD",
			titleEn: "TOFD Internal Crack Tip Depth",
			problemAr: "فحص لحام بسماكة 30 mm باستخدام PCS = 60 mm (S = 30 mm)، سرعة طولية c = 5.9 mm/µs، ظهر حيود الطرف العلوي عند t = 12.0 µs. احسب العمق d.",
			problemEn: "In a 30 mm weld with PCS = 60 mm (S = 30 mm) and c = 5.9 mm/µs, top tip diffraction arrives at t = 12.0 µs. Compute depth d.",
			stepsAr: ["ct / 2 = (5.9 × 12.0) / 2 = 35.4 mm.", "d = √(35.4² − 30²) = √(1253.16 − 900) = √353.16 = 18.79 mm."],
			stepsEn: ["ct / 2 = (5.9 × 12.0) / 2 = 35.4 mm.", "d = √(35.4² − 30²) = √353.16 = 18.79 mm."],
			resultAr: "عمق الطرف العلوي ≈ 18.8 mm من سطح المسح.",
			resultEn: "Upper crack tip depth ≈ 18.8 mm from scanning surface."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "ماذا يحدث إذا تجاوزت قيمة Pitch نصف الطول الموجي (λ/2) أثناء توجيه الشعاع؟",
				promptEn: "What artifact occurs if element pitch exceeds λ/2 during steering?",
				hintAr: "Secondary lobes.",
				hintEn: "Secondary unwanted beams.",
				solutionAr: "تظهر فصوص التشتت (Grating Lobes) التي تنتج إشارات كاذبة.",
				solutionEn: "Grating lobes appear, risking spurious indications."
			},
			{
				level: "intermediate",
				promptAr: "اذكر موقع المنطقتين الميتتين الرئيسيتين في تقنية TOFD.",
				promptEn: "Name the two primary dead zones in TOFD.",
				hintAr: "أعلى وأسفل الجدار.",
				hintEn: "Top and bottom surfaces.",
				solutionAr: "المنطقة الميتة السطحية (الموجة الجانبية) والمنطقة الميتة الخلفية (صدى الجدار الخلفي).",
				solutionEn: "Lateral-wave (near-surface) dead zone and backwall (far-surface) dead zone."
			},
			{
				level: "advanced",
				promptAr: "احسب ارتفاع عيب إذا كان عمق طرفه العلوي 12.4 mm وطرفه السفلي 19.6 mm.",
				promptEn: "Compute through-wall crack height from tip depths 12.4 mm and 19.6 mm.",
				hintAr: "الفرق بين العمقين.",
				hintEn: "Subtract upper from lower depth.",
				solutionAr: "H = 19.6 − 12.4 = 7.2 mm.",
				solutionEn: "H = 7.2 mm."
			}
		],
		labProtocol: {
			titleAr: "تجربة محاكاة: تصميم خطة مسح PAUT+TOFD متكاملة لسمك 28 mm",
			titleEn: "Lab Protocol: Combined PAUT + TOFD Scan Plan (28 mm Plate)",
			objectiveAr: "ضبط زوايا 40°–70° لـ PAUT وحساب PCS الأمثل لـ TOFD عند 2/3 سماكة الجدار.",
			objectiveEn: "Configure 40°–70° PAUT sectorial sweep and compute TOFD PCS focused at 2/3 wall thickness.",
			equipmentAr: [
				"وحدة PAUT/TOFD",
				"مسبار مصفوفة 5L64",
				"زوج مسبار TOFD 5 MHz",
				"Encoder معاير",
				"كتلة IIW/Navships"
			],
			equipmentEn: [
				"PAUT/TOFD instrument",
				"5L64 array probe",
				"Matched 5 MHz TOFD pair",
				"Calibrated encoder",
				"Reference calibration block"
			],
			stepsAr: [
				"التحقق من سلامة العناصر النشطة.",
				"تنفيذ Wedge Delay وTCG على جميع الزوايا.",
				"ضبط PCS لتركيز الحزمة عند 2/3 T.",
				"تنفيذ المسح المرمز وتحليل العيوب بالأقواس."
			],
			stepsEn: [
				"Run dead-element verification.",
				"Perform wedge delay & multi-angle TCG.",
				"Set PCS to intersect at 2/3 wall thickness.",
				"Execute encoded scan and size indications."
			],
			interpretationAr: "تحقق من انعكاس الطور (180° phase shift) بين الطرف العلوي والسفلي في TOFD.",
			interpretationEn: "Confirm opposite signal polarity between top and bottom diffracted tips.",
			acceptanceNoteAr: "تُطبق قواعد قبول الهندسة الحرجة (ECA / ASME Code Case 2235) فقط بعد موافقة الجهة المختصة.",
			acceptanceNoteEn: "Fracture-mechanics acceptance (e.g., ASME Sec VIII App. 4/CCA) requires authorized engineering approval."
		},
		standardsScope: [{
			code: "ASME Sec V Art 4 (App IV/V)",
			scopeAr: "متطلبات الفحص بالمصفوفات الطورية (PAUT) وTOFD.",
			scopeEn: "PAUT and TOFD procedure rules and calibration.",
			editionNoteAr: "راجع الملحق الخاص بكل تقنية وإصداره.",
			editionNoteEn: "Verify mandatory appendices per edition."
		}, {
			code: "ISO 13588 / 10863",
			scopeAr: "فحص اللحامات بـ PAUT (13588) وTOFD (10863).",
			scopeEn: "Weld PAUT (ISO 13588) and TOFD (ISO 10863).",
			editionNoteAr: "مرتبطة بمستويات القبول الدولية.",
			editionNoteEn: "Paired with ISO acceptance specs."
		}],
		references: [{
			title: "Introduction to Phased Array Ultrasonic Technology Applications",
			authorOrBody: "Olympus / Evident",
			relevanceAr: "شرح تطبيقي لقوانين البؤرة والمجسات.",
			relevanceEn: "Practical focal-law & array handbook."
		}, {
			title: "Handbook of Advanced Nondestructive Evaluation",
			authorOrBody: "Ida & Meyendorf",
			relevanceAr: "معالجة FMC/TFM والتقنيات الحديثة.",
			relevanceEn: "FMC/TFM and advanced array imaging."
		}],
		glossary: [
			{
				termEn: "Focal Law",
				termAr: "قانون البؤرة",
				definitionAr: "مجموعة تأخيرات زمنية محددة لتوجيه أو تركيز حزمة المصفوفة الطورية.",
				definitionEn: "Calculated firing-delay sequence steering or focusing an array beam."
			},
			{
				termEn: "PCS (Probe Center Separation)",
				termAr: "المسافة بين مركزي المسبارين",
				definitionAr: "المسافة الفاصلة بين مرسل ومستقبل TOFD وتتحكم في عمق التقاطع.",
				definitionEn: "Distance between TOFD transmitter and receiver index points."
			},
			{
				termEn: "Grating Lobe",
				termAr: "فص تشتت ضار",
				definitionAr: "حزمة ثانوية غير مرغوب فيها تظهر نتيجة كبر المسافة بين العناصر.",
				definitionEn: "Unwanted secondary acoustic lobe caused by excessive element pitch."
			}
		],
		capstoneProject: {
			titleAr: "مشروع تخرج: خطة PAUT+TOFD مع حساب تغطية الشعاع لسمك 40 mm",
			titleEn: "Capstone: Combined PAUT+TOFD Coverage Study (40 mm Weld)",
			briefAr: "صمم خطة تغطية كاملة للجذر والحواف والتاج مع رسم CAD مبسط للمسح وتقدير المنطقة الميتة.",
			briefEn: "Produce a coverage study verifying root, bevel, and crown detection plus quantified TOFD dead zones.",
			deliverablesAr: [
				"جدول Focal Laws",
				"حساب PCS وDead Zones",
				"تقرير تحليل S-Scan/TOFD افتراضي"
			],
			deliverablesEn: [
				"Focal-law table",
				"PCS & dead-zone worksheet",
				"Mock flaw-sizing report"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أي خاصية تجعل TOFD أفضل من RT في تقييم الشروخ المستوية؟",
				promptEn: "What makes TOFD superior to RT for sizing planar cracks?",
				optionsAr: [
					"قياس الارتفاع الدقيق عبر الحيود",
					"عدم الحاجة لكوبلانت",
					"كشف السطح غير المغناطيسي فقط",
					"قياس السمك بالليزر"
				],
				optionsEn: [
					"Accurate height sizing via diffraction",
					"No couplant needed",
					"Non-magnetic alloys only",
					"Laser thickness"
				],
				correctIndex: 0,
				answerAr: "يقيس الحيود من أطراف الشق الارتفاع بدقة بغض النظر عن اتجاهه.",
				answerEn: "Tip diffraction measures through-wall height directly."
			},
			{
				type: "numeric",
				promptAr: "إذا كان S = 25 mm وc = 5.9 mm/µs وt = 10 µs، احسب d.",
				promptEn: "Compute d for S = 25 mm, c = 5.9 mm/µs, t = 10 µs.",
				answerAr: "ct/2 = 29.5 mm ⇒ d = √(29.5² − 25²) = √245.25 ≈ 15.7 mm.",
				answerEn: "≈ 15.7 mm."
			},
			{
				type: "essay",
				promptAr: "لماذا يُفضّل دمج PAUT مع TOFD في فحص أوعية الضغط السميكة؟",
				promptEn: "Why combine PAUT and TOFD on thick-walled pressure vessels?",
				answerAr: "يعوض PAUT المناطق الميتة لـ TOFD قرب السطح والجذر ويحدد موقع العيب عرضياً، بينما يوفر TOFD قياساً فائق السرعة والدقة لارتفاع العيوب الداخلية.",
				answerEn: "PAUT covers TOFD dead zones and lateral positioning while TOFD delivers fast, accurate through-wall height sizing."
			}
		],
		technicalReviewNoteAr: "تتطلب تقنيات PAUT/TOFD تأهيلاً تخصصياً وإثبات أداء (Procedure Demonstration) على كتل تحاكي العيوب الحقيقية.",
		technicalReviewNoteEn: "PAUT/TOFD require specialized qualification and demonstrated flaw-sizing performance blocks."
	},
	"book-ae-lt": {
		bookId: "book-ae-lt",
		priorityTier: 2,
		auditGapLabelAr: "أولوية ثانية · تعميق خوارزميات AE وطرق Leak Testing",
		auditGapLabelEn: "Priority 2 · Expand AE algorithms & LT methods",
		targetStudyHours: 24,
		learningObjectivesAr: [
			"تمييز أنواع مجسات الانبعاث الصوتي (Resonant vs. Broadband)، ضبط Threshold، وفصل الضوضاء عن الإشارات النشطة.",
			"شرح خوارزميات تحديد الموقع (Linear, Planar, 3D) وتأثيرات Kaiser وFelicity.",
			"مقارنة طرق اختبار التسريب (تغير الضغط، الفراغ، غاز التتبع) وحساب حساسيتها وحدودها."
		],
		learningObjectivesEn: [
			"Compare resonant vs. broadband AE sensors, set thresholds, and filter background noise.",
			"Apply linear, planar, and 3D source location plus Kaiser/Felicity ratios.",
			"Compare pressure-change, vacuum, and tracer-gas LT methods, sensitivity limits, and reporting."
		],
		deepTopics: [
			{
				id: "ae-wave",
				titleAr: "انتشار الموجات في AE (Lamb / Bulk)",
				titleEn: "AE Wave Propagation & Lamb Modes",
				priority: "core",
				summaryAr: "تنتشر موجات AE في الألواح الرقيقة على شكل موجات لامب المتشتتة (S₀ وA₀) بسرعات مختلفة.",
				summaryEn: "Thin plates support dispersive Lamb modes (extensional S₀ and flexural A₀) impacting arrival timing."
			},
			{
				id: "ae-sens",
				titleAr: "أنواع المجسات والاقتران (Sensor Types & Coupling)",
				titleEn: "Resonant vs. Broadband AE Sensors",
				priority: "core",
				summaryAr: "المجسات الرنانة (مثل 150 kHz) تمنح حساسية عالية؛ واسعة النطاق مناسبة لتحليل الترددات (FFT).",
				summaryEn: "Resonant sensors maximize SNR; broadband sensors capture spectral content for classification."
			},
			{
				id: "ae-cond",
				titleAr: "تكييف الإشارة (Signal Conditioning)",
				titleEn: "Preamplifiers & Band-Pass Filtering",
				priority: "core",
				summaryAr: "تضخيم الإشارة الضعيفة قرب المسبار بـ 40 dB مع مرشحات تمرير نطاق لإزالة ضوضاء الماكينات.",
				summaryEn: "40 dB preamplifiers and band-pass filters reject low-frequency mechanical noise."
			},
			{
				id: "ae-noise",
				titleAr: "تمييز الضوضاء (Noise Discrimination)",
				titleEn: "Noise Filtering & Guard Sensors",
				priority: "applied",
				summaryAr: "استخدام حساسات حراسة (Guard Sensors) ومراقبة علاقة Energy vs. Amplitude لعزل الاحتكاك والتسرب.",
				summaryEn: "Guard sensors and waveform parameter cross-plots eliminate mechanical rubbing and EMI."
			},
			{
				id: "ae-hit",
				titleAr: "العتبة وتعريف الضربة (Threshold & HDT/HLT)",
				titleEn: "Threshold, PDT, HDT & HLT Parameters",
				priority: "core",
				summaryAr: "ضبط زمن تعريف الضربة (HDT) وزمن القفل (HLT) يمنع تقطيع الحدث الواحد أو دمج حدثين.",
				summaryEn: "Proper HDT/HLT timing cleanly segments individual AE hits without echo-splitting."
			},
			{
				id: "ae-algo",
				titleAr: "خوارزميات تحديد الموقع (TDOA)",
				titleEn: "Source Location Algorithms (TDOA)",
				priority: "core",
				summaryAr: "تُحسب المسافة من فرق زمن الوصول بين المسبارات وسرعة الموجة المعايرة باختبار كسر الرصاص (Hsu-Nielsen).",
				summaryEn: "Triangulate active sources via arrival-time differences calibrated with Hsu-Nielsen pencil-lead breaks."
			},
			{
				id: "ae-3d",
				titleAr: "الموقع المستوي وثلاثي الأبعاد (Planar / 3D)",
				titleEn: "Planar & 3D Localization",
				priority: "advanced",
				summaryAr: "يتطلب الموقع المستوي 3 مجسات على الأقل؛ ويتطلب الموقع ثلاثي الأبعاد 4 مجسات غير واقعة بنفس المستوى.",
				summaryEn: "Planar location needs ≥3 sensors; 3D volumetric location needs ≥4 non-coplanar sensors."
			},
			{
				id: "ae-daq",
				titleAr: "جمع البيانات (Data Acquisition)",
				titleEn: "AE Data Acquisition Architecture",
				priority: "applied",
				summaryAr: "تسجيل الضغط/الحمل بالتزامن مع ضربات AE لربط النشاط بمراحل التحميل.",
				summaryEn: "Synchronize pressure/load telemetry with hit rates and cumulative energy."
			},
			{
				id: "ae-res",
				titleAr: "تحليل نتائج اختبار AE",
				titleEn: "AE Severity Grading & Felicity Ratio",
				priority: "core",
				summaryAr: "نسبة فيليسيتي (FR = P_onset / P_prev_max) أقل من 1.0 تنبه لنمو عيب نشط يستدعي المتابعة بـ UT/MT.",
				summaryEn: "FR < 1.0 flags structurally significant active damage needing follow-up NDT.",
				formulaLatex: "FR = \\frac{P_{\\text{AE onset}}}{P_{\\text{previous max}}}"
			},
			{
				id: "lt-comp",
				titleAr: "مقارنة طرق اختبار التسريب",
				titleEn: "Leak Testing Method Comparison",
				priority: "core",
				summaryAr: "من الفقاعة البسيطة (10⁻³ mbar·L/s) إلى قياس الطيف الكتلي بالهيليوم (10⁻¹¹ mbar·L/s).",
				summaryEn: "From bubble testing (~10⁻³) up to helium mass-spectrometer detection (~10⁻¹¹ mbar·L/s)."
			},
			{
				id: "lt-press",
				titleAr: "اختبار تغير الضغط (Pressure Change)",
				titleEn: "Pressure-Decay / Rise Testing",
				priority: "applied",
				summaryAr: "يحتاج تعويضاً دقيقاً لتغير درجة الحرارة لأن تغير 1°C يغير الضغط بشكل يضاهي تسريباً صغيراً.",
				summaryEn: "Strictly compensate ambient temperature shifts via ideal gas law (P₁V/T₁ = P₂V/T₂)."
			},
			{
				id: "lt-vac",
				titleAr: "اختبار الفراغ (Vacuum Box)",
				titleEn: "Vacuum Box Bubble Testing",
				priority: "applied",
				summaryAr: "مثالي لفحص لحامات أرضيات الخزانات ذات الوصول من جانب واحد باستخدام محلول صابوني.",
				summaryEn: "Standard one-sided screening for tank-floor lap welds using detergent solution."
			},
			{
				id: "lt-tracer",
				titleAr: "غاز التتبع (Helium Tracer Gas - نظرياً)",
				titleEn: "Tracer Gas Principles (HMSLD)",
				priority: "advanced",
				summaryAr: "يتطلب تدفقاً جزيئياً عند ضغوط منخفضة وحساب زمن الاستجابة؛ مثالي لأوعية التفريغ والتبريد الفائق.",
				summaryEn: "He mass spectrometry detects micro-leaks using sniffer or vacuum-hood modes."
			},
			{
				id: "lt-lim",
				titleAr: "الحساسية والحدود التشغيلية",
				titleEn: "Sensitivity Limits & Clogging Risks",
				priority: "applied",
				summaryAr: "السوائل أو الشحوم أو الطلاء قد تسد التسريب مؤقتاً وتسبب نتيجة سلبية كاذبة.",
				summaryEn: "Oil, water, or coating films can plug micro-leaks and mask true leakage."
			},
			{
				id: "lt-doc",
				titleAr: "توثيق نتائج اختبارات AE/LT",
				titleEn: "AE/LT Reporting & Calibration Logs",
				priority: "applied",
				summaryAr: "توثيق منحنيات الضغط، درجات الحرارة، حساسية التسريب، ونتائج التحقق بـ PLB أو التسريب القياسي.",
				summaryEn: "Log load ramps, temperature stabilization, calibrated leak standard checks, and follow-up NDT."
			}
		],
		equations: [{
			titleAr: "نسبة فيليسيتي وحساب معدل التسريب",
			titleEn: "Felicity Ratio & Pressure-Decay Leak Rate",
			latex: "FR = \\frac{P_{\\text{onset}}}{P_{\\text{max}}}, \\qquad Q = \\frac{\\Delta P \\cdot V}{\\Delta t}",
			assumptionsAr: "ثبات درجة الحرارة أو تعويضها (PV/T) في حساب معدل التسريب Q.",
			assumptionsEn: "Isothermal or temperature-compensated vessel volume V during pressure-decay testing.",
			symbols: [
				{
					symbol: "FR",
					meaningAr: "نسبة فيليسيتي",
					meaningEn: "Felicity ratio",
					unit: "—"
				},
				{
					symbol: "Q",
					meaningAr: "معدل التسريب",
					meaningEn: "Leak rate",
					unit: "Pa·m³/s or mbar·L/s"
				},
				{
					symbol: "ΔP",
					meaningAr: "التغير في الضغط",
					meaningEn: "Pressure drop",
					unit: "Pa / mbar"
				},
				{
					symbol: "V",
					meaningAr: "الحجم الداخلي",
					meaningEn: "Internal volume",
					unit: "m³ / L"
				},
				{
					symbol: "Δt",
					meaningAr: "مدة الاختبار",
					meaningEn: "Test duration",
					unit: "s"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب معدل التسريب لوعاء حجمه 200 L",
			titleEn: "Pressure-Decay Leak Rate Example",
			problemAr: "انخفض ضغط وعاء حجمه 200 L بمقدار 1.5 mbar خلال 1000 ثانية عند درجة حرارة ثابتة. احسب Q.",
			problemEn: "A 200 L vessel loses 1.5 mbar over 1000 s at constant temperature. Compute leak rate Q.",
			stepsAr: ["Q = (ΔP × V) / Δt = (1.5 × 200) / 1000 = 0.30 mbar·L/s."],
			stepsEn: ["Q = (1.5 × 200) / 1000 = 0.30 mbar·L/s."],
			resultAr: "Q = 0.30 mbar·L/s.",
			resultEn: "Q = 0.30 mbar·L/s."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "كم عدد مجسات AE المطلوب كحد أدنى للموقع المستوي والموقع ثلاثي الأبعاد؟",
				promptEn: "Minimum sensor count for planar vs. 3D AE source location?",
				hintAr: "أضف +1 لكل بُعد.",
				hintEn: "Add 1 per dimension.",
				solutionAr: "3 مجسات للمستوي، و4 مجسات غير مستوية لثلاثي الأبعاد.",
				solutionEn: "3 for planar, 4 non-coplanar for 3D."
			},
			{
				level: "intermediate",
				promptAr: "ظهر نشاط AE عند ضغط 8.5 bar بعد أن بلغ الحمل السابق 10.0 bar. احسب نسبة فيليسيتي.",
				promptEn: "AE resumes at 8.5 bar after prior max 10.0 bar. Calculate FR.",
				hintAr: "FR = 8.5 / 10.0.",
				hintEn: "FR = P_onset / P_max.",
				solutionAr: "FR = 0.85 (< 0.95 ⇒ مؤشر ضرر نشط يستدعي فحصاً تكميلياً).",
				solutionEn: "FR = 0.85 (indicates active flaw growth requiring follow-up NDT)."
			},
			{
				level: "advanced",
				promptAr: "لماذا يؤثر كسر قلم الرصاص (Hsu-Nielsen) على جودة معايرة AE؟",
				promptEn: "What does a Hsu-Nielsen pencil-lead break verify?",
				hintAr: "سرعة الموجة والاقتران.",
				hintEn: "Coupling and velocity.",
				solutionAr: "يولّد موجة مرجعية اصطناعية قياسية للتحقق من حساسية واقتران كل مجس وقياس سرعة الصوت الفعلية.",
				solutionEn: "Creates a repeatable broadband acoustic burst to verify sensor coupling and wave velocity."
			}
		],
		labProtocol: {
			titleAr: "تجربة معملية: التحقق من مجسات AE باختبار PLB وحساب TDOA",
			titleEn: "Lab Protocol: AE PLB Attenuation & TDOA Localization Check",
			objectiveAr: "قياس فرق زمن الوصول بين مجسين وتحديد موقع المصدر بدقة.",
			objectiveEn: "Measure TDOA between two sensors and localize simulated emission.",
			equipmentAr: [
				"نظاما مجس AE 150 kHz",
				"مضخم أولي 40 dB",
				"قلم 0.5 mm 2H بحلقة توجيه",
				"سطح لوح فولاذي"
			],
			equipmentEn: [
				"Two 150 kHz AE sensors",
				"40 dB preamps",
				"0.5 mm 2H pencil + Hsu-Nielsen shoe",
				"Steel test plate"
			],
			stepsAr: [
				"ركّب المجسين وثبتهما بجل اقتران.",
				"أجرِ كسر رصاص قرب كل مجس للتحقق من السعة (>80 dB).",
				"اكسر الرصاص بمنتصف المسافة ثم على ثلث المسافة وقارن موقع TDOA المحسوب."
			],
			stepsEn: [
				"Couple sensors at known spacing.",
				"Verify >80 dB amplitude on adjacent PLBs.",
				"Break lead at midpoint and 1/3 span; compare computed TDOA location."
			],
			interpretationAr: "انخفاض السعة المفاجئ في أحد المجسات يعني ضعف اقتران أو تلف كابل.",
			interpretationEn: "Low amplitude at one sensor signals poor coupling or cable fault.",
			acceptanceNoteAr: "لا يعطي AE أبعاد العيب مباشرة؛ يجب تأكيد المناطق المصنفة بـ UT أو MT.",
			acceptanceNoteEn: "AE detects active stress waves only; follow up flagged clusters with UT/MT for sizing."
		},
		standardsScope: [{
			code: "ASME Sec V Art 12 & 10",
			scopeAr: "فحص AE للأوعية المعدنية (Art 12) واختبار التسريب (Art 10).",
			scopeEn: "Acoustic emission (Art 12) and leak testing (Art 10).",
			editionNoteAr: "راجع الملاحق الإلزامية وإصدار BPVC.",
			editionNoteEn: "Verify mandatory appendices."
		}],
		references: [{
			title: "ASNT NDT Handbook, Vol. 6: Acoustic Emission Testing",
			authorOrBody: "ASNT",
			relevanceAr: "مرجع نظري وتطبيقي في تحليل الموجات وتحديد الموقع.",
			relevanceEn: "Authoritative AE text."
		}, {
			title: "ASNT NDT Handbook, Vol. 1: Leak Testing",
			authorOrBody: "ASNT",
			relevanceAr: "حسابات الفراغ وغاز التتبع.",
			relevanceEn: "Definitive leak-testing guide."
		}],
		glossary: [{
			termEn: "Kaiser Effect",
			termAr: "تأثير كايزر",
			definitionAr: "غياب الانبعاث الصوتي الملموس حتى يتجاوز الحمل أقصى حمل سابق.",
			definitionEn: "Absence of significant AE until prior peak load is exceeded."
		}, {
			termEn: "Felicity Ratio",
			termAr: "نسبة فيليسيتي",
			definitionAr: "نسبة ضغط بدء الانبعاث الجديد إلى أقصى ضغط سابق، وانخفاضها عن 1 ينبئ بضرر.",
			definitionEn: "Ratio of AE onset load to previous maximum load."
		}],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: برنامج اختبار AE+Vacuum Box لخزان تخزين",
			titleEn: "Capstone: Combined AE & Vacuum Box Integrity Plan",
			briefAr: "صمم شبكة مجسات AE حول جدار الخزان وحدد بروتوكول الفحص بالفراغ للحامات القاع.",
			briefEn: "Design sensor array spacing, PLB verification, and vacuum-box bubble procedure for tank bottom welds.",
			deliverablesAr: [
				"مخطط توزيع المجسات",
				"جدول معايير الضوضاء والعتبة",
				"نموذج تقرير اختبار التسريب"
			],
			deliverablesEn: [
				"Sensor layout diagram",
				"Threshold & noise filter sheet",
				"LT test report form"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أي طريقة اختبار تسريب تمنح أعلى حساسية لاكتشاف التسريبات المجهرية؟",
				promptEn: "Which LT method provides the highest micro-leak sensitivity?",
				optionsAr: [
					"فقاعة صابون",
					"تغير الضغط",
					"طيف كتلة الهيليوم",
					"الفحص البصري"
				],
				optionsEn: [
					"Bubble test",
					"Pressure decay",
					"Helium mass spec",
					"Direct VT"
				],
				correctIndex: 2,
				answerAr: "مقياس طيف كتلة الهيليوم (HMSLD).",
				answerEn: "Helium mass spectrometer leak detector."
			},
			{
				type: "numeric",
				promptAr: "انخفض الضغط 2 mbar في حجم 500 L خلال 500 s؛ احسب Q.",
				promptEn: "Find Q if ΔP = 2 mbar, V = 500 L, Δt = 500 s.",
				answerAr: "(2 × 500) / 500 = 2.0 mbar·L/s.",
				answerEn: "2.0 mbar·L/s."
			},
			{
				type: "essay",
				promptAr: "لماذا قد يفشل اختبار الضغط في كشف تسريب دقيق دون تعويض درجة الحرارة؟",
				promptEn: "Why must temperature be compensated in pressure-decay tests?",
				answerAr: "يتغير ضغط الغاز المحبوس خطياً مع درجة الحرارة المطلقة، ما قد يحجب تسريباً فعلياً أو يولد إنذاراً كاذباً.",
				answerEn: "Thermal drift shifts sealed pressure independently of leakage, producing false passes or false failures."
			}
		],
		technicalReviewNoteAr: "لا تُنفذ اختبارات الضغط والغاز المضغوط إلا بعد تقييم الطاقة المخزونة وتأمين منطقة الاستبعاد.",
		technicalReviewNoteEn: "Pneumatic/pressure tests require stored-energy hazard assessment and strict exclusion zones."
	},
	"book-api-integrity": {
		bookId: "book-api-integrity",
		priorityTier: 2,
		auditGapLabelAr: "أولوية ثانية · استكمال API 510/570/653 وRBI وFFS",
		auditGapLabelEn: "Priority 2 · Complete API 510/570/653, RBI & FFS",
		targetStudyHours: 28,
		learningObjectivesAr: [
			"إتقان حسابات معدل التآكل (قصير/طويل المدى) والعمر المتبقي وفترات التفتيش.",
			"تحديد آليات التلف وفق API 571 (CUI, SCC, HTHA) وتطبيق إدارة CML/TML.",
			"التمييز بين مستويات التقييم الثلاثة في API 579 (FFS) ومبادئ مصفوفة المخاطر RBI."
		],
		learningObjectivesEn: [
			"Calculate short/long-term corrosion rates, remaining life, and inspection intervals.",
			"Diagnose API 571 damage mechanisms (CUI, SCC, HTHA) and manage CML/TML programs.",
			"Differentiate API 579 FFS Levels 1–3 and API 580/581 RBI risk matrices."
		],
		deepTopics: [
			{
				id: "api-dm",
				titleAr: "آليات التلف التفصيلية (API 571)",
				titleEn: "API 571 Damage Mechanisms Catalog",
				priority: "core",
				summaryAr: "تصنيف التلف إلى ميكانيكي/معدني وتآكل منتظم/موضعي وتصدع بيئي.",
				summaryEn: "Categorizes thinning, metallurgical changes, localized corrosion, and environmental cracking."
			},
			{
				id: "api-cr",
				titleAr: "حسابات معدل التآكل (LT vs. ST)",
				titleEn: "Long-Term & Short-Term Corrosion Rates",
				priority: "core",
				summaryAr: "يُعتمد غالباً المعدل الأكبر بين طويل المدى (LT) وقصير المدى (ST) لأغراض التحفظ الهندسي.",
				summaryEn: "Conservatively govern remaining life using the higher of LT and ST rates unless justified."
			},
			{
				id: "api-rl",
				titleAr: "حسابات العمر المتبقي مع مسائل متنوعة",
				titleEn: "Remaining Life & Next Inspection Interval",
				priority: "core",
				summaryAr: "RL = (t_act − t_min)/CR وتُحدّد الفترة القصوى للتفتيش بنصف العمر المتبقي أو حد الكود (أيهما أقل).",
				summaryEn: "Half remaining life capped by code max interval (e.g., 10 yr for vessels per API 510).",
				formulaLatex: "RL = \\frac{t_{\\text{actual}} - t_{\\min}}{CR}"
			},
			{
				id: "api-cml",
				titleAr: "إدارة CML وTML",
				titleEn: "CML & TML Program Management",
				priority: "applied",
				summaryAr: "اختيار نقاط مراقبة التآكل في المرافق الحرجة (الأكواع، نقاط الحقن، مناطق الركود) وتتبعها دورياً.",
				summaryEn: "Target dead-legs, injection points, elbows, and mix zones with repeatable UT grids."
			},
			{
				id: "api-data",
				titleAr: "تحليل بيانات السماكة الإحصائي",
				titleEn: "Thickness Data Outlier & Trend Analysis",
				priority: "applied",
				summaryAr: "فحص القراءات الشاذة والتحقق من دقة الجهاز وإزالة الطلاء قبل قبول أي ارتفاع ظاهري بالسمك.",
				summaryEn: "Scrub invalid readings, account for probe/coating error, and trend statistically."
			},
			{
				id: "api-loc",
				titleAr: "التآكل الموضعي (Localized Corrosion)",
				titleEn: "Localized Corrosion Strategies",
				priority: "applied",
				summaryAr: "لا تكفي قراءة نقطة واحدة؛ يُلزم استخدام مسح C-Scan أو RT جانبي (Profile RT) لرصد أعمق نقطة.",
				summaryEn: "Use scanning grids, automated UT, or profile RT to capture minimum local wall thickness."
			},
			{
				id: "api-cui",
				titleAr: "التآكل تحت العزل (CUI)",
				titleEn: "Corrosion Under Insulation (CUI)",
				priority: "core",
				summaryAr: "يبلغ ذروته عادة بين −12°C و175°C في الفولاذ الكربوني (و50–175°C لتشقق الكلوريد في الستانلس).",
				summaryEn: "Peaks in wet cyclic windows (−12 to 175°C CS; chloride SCC risk in austenitic SS)."
			},
			{
				id: "api-scc",
				titleAr: "التشقق التآكلي الإجهادي (SCC)",
				titleEn: "Stress Corrosion Cracking (SCC)",
				priority: "core",
				summaryAr: "يتطلب اجتماع ثلاثة عوامل: معدن حساس + وسط بيئي محدد + إجهاد شد متبقٍ أو مطبق.",
				summaryEn: "Requires susceptible alloy + specific environment + tensile stress simultaneously."
			},
			{
				id: "api-htha",
				titleAr: "الهجوم الهيدروجيني عالي الحرارة (HTHA)",
				titleEn: "High-Temperature Hydrogen Attack (HTHA)",
				priority: "advanced",
				summaryAr: "تتفاعل ذرات الهيدروجين مع الكربيدات مكونة ميثاناً يسبب فجوات وتشققاً؛ وتُستخدم منحنيات Nelson للوقاية.",
				summaryEn: "Decarburization and methane fissuring evaluated via API 941 Nelson curves and PAUT/TOFD."
			},
			{
				id: "api-rbi",
				titleAr: "تقييم المخاطر (API 580 / 581)",
				titleEn: "Risk-Based Inspection (API 580 / 581)",
				priority: "core",
				summaryAr: "المخاطر = احتمالية الفشل (PoF) × عاقبة الفشل (CoF) لتوجيه موارد التفتيش نحو المعدات الأكثر خطورة.",
				summaryEn: "Risk = PoF × CoF, optimizing inspection intervals and method effectiveness."
			},
			{
				id: "api-ffs",
				titleAr: "مستويات API 579 (FFS Levels 1–3)",
				titleEn: "API 579 / ASME FFS-1 Levels 1–3",
				priority: "core",
				summaryAr: "Level 1 للمهندس الميداني بقواعد متحفظة؛ Level 2 لتحليل هندسي تفصيلي؛ Level 3 لمحاكاة العناصر المحدودة (FEA).",
				summaryEn: "Progressive conservatism from screening formulas (L1) to detailed calc (L2) and FEA (L3)."
			},
			{
				id: "api-brit",
				titleAr: "تقييم الكسر الهش (Brittle Fracture)",
				titleEn: "Brittle Fracture Screening (MDMT)",
				priority: "advanced",
				summaryAr: "مقارنة أدنى درجة حرارة معدنية للتصميم (MDMT) ومخاطر التشغيل البارد المفاجئ.",
				summaryEn: "Evaluate minimum design metal temperature and pressurization sequence risks."
			},
			{
				id: "api-pit",
				titleAr: "تقييم التنقر (Pitting Assessment)",
				titleEn: "API 579 Part 6 Pitting Assessment",
				priority: "applied",
				summaryAr: "تحديد عمق وقطر وتوزيع الحفر (RSF) لتحديد قابلية استمرار المعدة بالخدمة.",
				summaryEn: "Assess pit depth, spacing, and remaining strength factor (RSF)."
			},
			{
				id: "api-struct",
				titleAr: "السلامة الإنشائية للخزانات والأوعية",
				titleEn: "Structural Integrity & Fitness Margin",
				priority: "applied",
				summaryAr: "ربط السماكة الدنيا بظروف التشغيل والضغط التصميمي والرياح والزلازل.",
				summaryEn: "Maintain safety margins across pressure, hydrostatic head, wind, and seismic loads."
			},
			{
				id: "api-case",
				titleAr: "دراسات حالة: أوعية وأنابيب وخزانات",
				titleEn: "Vessel, Piping & Tank Case Studies",
				priority: "applied",
				summaryAr: "حالات تطبيقية متكاملة تشمل إصلاح اللحام (API 510/570/653) وإعادة التصنيف (Rerating).",
				summaryEn: "Integrated remaining-life, weld repair, and rerating workflow examples."
			}
		],
		equations: [{
			titleAr: "معدل التآكل والعمر المتبقي",
			titleEn: "Corrosion Rate & Remaining Life",
			latex: "CR = \\frac{t_{\\text{prev}} - t_{\\text{act}}}{\\Delta \\text{yr}}, \\qquad RL = \\frac{t_{\\text{act}} - t_{\\min}}{CR}",
			assumptionsAr: "معدل تآكل خطي مستقر؛ يجب إعادة التقييم عند تغير ظروف التشغيل.",
			assumptionsEn: "Assumes steady linear corrosion; re-evaluate immediately after process upsets.",
			symbols: [
				{
					symbol: "CR",
					meaningAr: "معدل التآكل السنوي",
					meaningEn: "Corrosion rate",
					unit: "mm/yr"
				},
				{
					symbol: "t_prev",
					meaningAr: "القراءة السابقة",
					meaningEn: "Previous thickness",
					unit: "mm"
				},
				{
					symbol: "t_act",
					meaningAr: "السماكة الفعلية الحالية",
					meaningEn: "Actual thickness",
					unit: "mm"
				},
				{
					symbol: "t_min",
					meaningAr: "الحد الأدنى الإنشائي للسماكة",
					meaningEn: "Minimum required thickness",
					unit: "mm"
				},
				{
					symbol: "RL",
					meaningAr: "العمر المتبقي",
					meaningEn: "Remaining life",
					unit: "yr"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب العمر المتبقي وموعد التفتيش القادم لوعاء API 510",
			titleEn: "API 510 Remaining Life & Inspection Interval",
			problemAr: "t_prev = 12.0 mm، t_act = 10.4 mm بعد 4 سنوات، t_min = 6.4 mm. احسب CR وRL وأقصى موعد للفحص الخارجي/الداخلي.",
			problemEn: "t_prev = 12.0 mm, t_act = 10.4 mm after 4 yr, t_min = 6.4 mm. Compute CR, RL, and max internal interval.",
			stepsAr: [
				"CR = (12.0 − 10.4) / 4 = 0.40 mm/yr.",
				"RL = (10.4 − 6.4) / 0.40 = 10.0 years.",
				"نصف العمر المتبقي = 5.0 سنوات (≤ سقف 10 سنوات في API 510)."
			],
			stepsEn: [
				"CR = (12.0 − 10.4) / 4 = 0.40 mm/yr.",
				"RL = (10.4 − 6.4) / 0.40 = 10.0 yr.",
				"Half remaining life = 5.0 yr (less than 10 yr cap)."
			],
			resultAr: "CR = 0.40 mm/yr · RL = 10.0 yr · الفحص القادم ≤ 5.0 سنوات.",
			resultEn: "CR = 0.40 mm/yr · RL = 10.0 yr · Next interval ≤ 5.0 yr."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "اذكر الثلاثة شروط اللازمة لحدوث SCC.",
				promptEn: "Name the three simultaneous conditions required for SCC.",
				hintAr: "مادة + بيئة + إجهاد.",
				hintEn: "Alloy + environment + stress.",
				solutionAr: "معدن قابل للتأثر + بيئة أكالة نوعية + إجهاد شد.",
				solutionEn: "Susceptible alloy + specific corrosive environment + tensile stress."
			},
			{
				level: "intermediate",
				promptAr: "إذا كان RL = 26 سنة، ما أقصى فترة للفحص الداخلي وفق القاعدة العامة لـ API 510؟",
				promptEn: "If RL = 26 yr, what is the typical API 510 max internal interval?",
				hintAr: "الأقل بين RL/2 و10 سنوات.",
				hintEn: "Lesser of RL/2 and 10 yr.",
				solutionAr: "10 سنوات.",
				solutionEn: "10 years."
			},
			{
				level: "advanced",
				promptAr: "متى ننتقل من المستوى 1 إلى المستوى 2 في تقييم API 579؟",
				promptEn: "When do you escalate from API 579 Level 1 to Level 2?",
				hintAr: "عند فشل الفحص الأولي.",
				hintEn: "When screening fails.",
				solutionAr: "عندما لا يجتاز العيب معايير Level 1 المحافظة أو تتوافر بيانات فحص وهندسة أكثر دقة.",
				solutionEn: "When conservative L1 screening fails or more detailed geometry/stress analysis is warranted."
			}
		],
		labProtocol: {
			titleAr: "تجربة تحليل بيانات: تقييم شبكة سماكات TML لكوع أنبوب",
			titleEn: "Lab Protocol: TML Elbow Thickness & Remaining-Life Analysis",
			objectiveAr: "رسم خريطة التآكل الداخلي/الخارجي وحساب CR وRL لكل نقطة وتحديد النقطة الحاكمة.",
			objectiveEn: "Evaluate elbow extrados/intrados grids, compute CR/RL, and flag controlling TML.",
			equipmentAr: [
				"مقياس سماكة UT ثنائي البلورة",
				"كتلة معايرة متدرجة",
				"جدول سجل القراءات التاريخي"
			],
			equipmentEn: [
				"Dual-element UT thickness gauge",
				"Step-wedge block",
				"Historical TML datasheet"
			],
			stepsAr: [
				"عاير الجهاز وتأكد من الحرارة.",
				"قِس النقاط الأربع (Extrados, Intrados, Sides).",
				"قارن بالسجل التاريخي واستخرج أعلى CR.",
				"احسب RL واقترح موعد التفتيش القادم."
			],
			stepsEn: [
				"Calibrate on step wedge.",
				"Collect 4-quadrant elbow readings.",
				"Compute governing LT/ST corrosion rates.",
				"Set next inspection due date."
			],
			interpretationAr: "انتبه للتآكل المتسارع في ظهر الكوع (Extrados) نتيجة التعرية-التآكل.",
			interpretationEn: "Watch elbow extrados closely for accelerated erosion-corrosion.",
			acceptanceNoteAr: "تخضع قرارات الاستمرار في الخدمة لموافقة مفتش API معتمد ومهندس التصميم.",
			acceptanceNoteEn: "Run-or-repair decisions require authorized API inspector and engineering approval."
		},
		standardsScope: [{
			code: "API 510 / 570 / 653",
			scopeAr: "تفتيش وإصلاح وتعديل أوعية الضغط والأنابيب والخزانات.",
			scopeEn: "In-service inspection of vessels, piping, and tanks.",
			editionNoteAr: "راجع آخر إصدار وملاحق API.",
			editionNoteEn: "Check latest API edition."
		}, {
			code: "API 579-1 / ASME FFS-1",
			scopeAr: "تقييم الصلاحية للخدمة (Fitness-For-Service).",
			scopeEn: "Quantitative FFS assessment levels 1–3.",
			editionNoteAr: "يتطلب فحصاً موثقاً ودقيقاً.",
			editionNoteEn: "Requires accurate measured inputs."
		}],
		references: [{
			title: "API Recommended Practice 571: Damage Mechanisms",
			authorOrBody: "API",
			relevanceAr: "دليل آليات التلف الصناعي.",
			relevanceEn: "Primary damage-mechanism reference."
		}, {
			title: "API 580 / 581: Risk-Based Inspection",
			authorOrBody: "API",
			relevanceAr: "منهجية RBI وحساب المخاطر.",
			relevanceEn: "Core RBI methodology."
		}],
		glossary: [
			{
				termEn: "CUI",
				termAr: "التآكل تحت العزل",
				definitionAr: "تلف يحدث بسبب احتباس الرطوبة تحت طبقة العزل الحراري.",
				definitionEn: "External corrosion caused by moisture trapped beneath insulation."
			},
			{
				termEn: "TML / CML",
				termAr: "نقطة قياس السماكة / مراقبة التآكل",
				definitionAr: "مواقع محددة ومكررة لمراقبة تآكل الأصول بمرور الوقت.",
				definitionEn: "Repeatable locations trended over time to monitor wall loss."
			},
			{
				termEn: "RSF",
				termAr: "معامل المقاومة المتبقية",
				definitionAr: "نسبة مقاومة الحمل للمكوّن المتضرر إلى مقاومة المكوّن السليم.",
				definitionEn: "Ratio of flawed component collapse load to undamaged load."
			}
		],
		capstoneProject: {
			titleAr: "مشروع تخرج: خطة سلامة أصول RBI + FFS لخط أنابيب متآكل",
			titleEn: "Capstone: Asset Integrity Plan (TML + RBI + FFS) for Piping Circuit",
			briefAr: "حلل آليات التلف المحتملة، حدد مواقع CML، احسب العمر المتبقي، واقترح توصية التفتيش التالية.",
			briefEn: "Assign damage mechanisms, CML map, remaining life, risk rank, and recommended NDT plan.",
			deliverablesAr: [
				"مصفوفة API 571",
				"جدول حسابات CR وRL",
				"توصية مصفوفة المخاطر RBI"
			],
			deliverablesEn: [
				"API 571 matrix",
				"CR/RL calculation table",
				"RBI risk-matrix placement"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "تحدث ذروة CUI في الفولاذ الكربوني عادة بين:",
				promptEn: "Peak CUI risk for carbon steel typically occurs around:",
				optionsAr: [
					"−12°C إلى 175°C",
					"250°C إلى 400°C",
					"500°C إلى 700°C",
					"أعلى من 800°C"
				],
				optionsEn: [
					"−12°C to 175°C",
					"250°C to 400°C",
					"500°C to 700°C",
					">800°C"
				],
				correctIndex: 0,
				answerAr: "−12°C إلى 175°C حيث يتكثف الماء ولا يتبخر بسرعة.",
				answerEn: "−12°C to 175°C where liquid water persists."
			},
			{
				type: "numeric",
				promptAr: "t_act = 9.0 mm، t_min = 6.0 mm، CR = 0.25 mm/yr. احسب RL.",
				promptEn: "Calculate RL for t_act = 9.0 mm, t_min = 6.0 mm, CR = 0.25 mm/yr.",
				answerAr: "(9.0 − 6.0) / 0.25 = 12 سنة.",
				answerEn: "12 years."
			},
			{
				type: "essay",
				promptAr: "قارن بين التقييم Level 1 وLevel 3 في API 579 من حيث الجهد والمحافظة.",
				promptEn: "Contrast API 579 Level 1 vs. Level 3 in conservatism and effort.",
				answerAr: "Level 1 سريع ومبني على صيغ متحفظة؛ Level 3 يعتمد على نماذج العناصر المحدودة (FEA) ويوفر أقل تحفظاً لكنه يحتاج خبرة وتحققاً هندسياً عالياً.",
				answerEn: "Level 1 is fast and conservative screening; Level 3 uses FEA/stress analysis to reduce conservatism at higher engineering effort."
			}
		],
		technicalReviewNoteAr: "يُشترط مراجعة مهندس سلامة أصول معتمد لقيم t_min وضغط التصميم وظروف الحريق قبل إصدار قرار FFS.",
		technicalReviewNoteEn: "Authorized asset-integrity engineers must validate t_min, design pressure, and load cases for FFS."
	}
};
//#endregion
//#region src/data/academicEnrichment/supportingDisciplines.ts
var SUPPORTING_DISCIPLINE_ENRICHMENTS = {
	"book-materials": {
		bookId: "book-materials",
		priorityTier: 2,
		auditGapLabelAr: "أولوية ثانية · تعميق المعالجة الحرارية ومخططات TTT/CCT والكسور",
		auditGapLabelEn: "Priority 2 · Deepen heat treatment, TTT/CCT & fracture",
		targetStudyHours: 28,
		learningObjectivesAr: [
			"ربط البنية الذرية وعيوب البلورة وحجم الحبيبات بالخواص الميكانيكية (القوة، المتانة، الصلادة).",
			"قراءة مخطط الحديد-كربون ومخططات TTT/CCT لتحديد نتائج المعالجة الحرارية.",
			"تمييز آليات الكسر الهش واللدن والكلال والزحف وربط كل عيب بطريقة NDT الأنسب."
		],
		learningObjectivesEn: [
			"Relate crystal defects and grain size to mechanical strength, toughness, and hardness.",
			"Read Fe-C phase and TTT/CCT diagrams to predict heat-treatment microstructures.",
			"Distinguish brittle, ductile, fatigue, and creep failures and map optimal NDT methods."
		],
		deepTopics: [
			{
				id: "mat-atom",
				titleAr: "البنية الذرية والروابط الذرية",
				titleEn: "Atomic Structure & Bonding",
				priority: "core",
				summaryAr: "تفسر الرابطة المعدنية التوصيلية الكهربائية والحرارية واللدونة العالية للمعادن.",
				summaryEn: "Metallic bonding explains conductivity, ductility, and malleability vs. brittle ceramics."
			},
			{
				id: "mat-def",
				titleAr: "عيوب البلورة (Vacancies, Dislocations, Grain Boundaries)",
				titleEn: "Crystal Defects & Dislocation Motion",
				priority: "core",
				summaryAr: "حركة الانخلاعات تحكم التشوه اللدن، وتعيق حدود الحبيبات حركتها مما يرفع المقاومة.",
				summaryEn: "Dislocation glide governs plastic deformation; grain boundaries impede glide to strengthen metals."
			},
			{
				id: "mat-grain",
				titleAr: "حجم الحبيبات وعلاقة Hall-Petch",
				titleEn: "Grain Size & Hall-Petch Strengthening",
				priority: "core",
				summaryAr: "تصغير الحبيبات يرفع مقاومة الخضوع والمتانة معاً دون خفض الليونة بشكل حاد.",
				summaryEn: "Finer grains raise both yield strength and fracture toughness simultaneously.",
				formulaLatex: "\\sigma_y = \\sigma_0 + k_y d^{-1/2}"
			},
			{
				id: "mat-fec",
				titleAr: "مخطط الحديد والكربون كاملاً",
				titleEn: "Complete Fe-C Equilibrium Phase Diagram",
				priority: "core",
				summaryAr: "فهم نقطة اليوتكتويد (0.77% C، 727°C) ومناطق الفريت، البرليت، الأوستنيت، والسمنتيت.",
				summaryEn: "Identify eutectoid point (0.77% C, 727°C) and ferrite, pearlite, austenite, and cementite fields."
			},
			{
				id: "mat-ht",
				titleAr: "المعالجة الحرارية (Annealing, Normalizing, Quenching, Tempering)",
				titleEn: "Heat-Treatment Cycles",
				priority: "core",
				summaryAr: "التلدين للّيونة، التطبيع لتوحيد الحبيبات، التبريد السريع لإنتاج المارتنزيت، والتطبيع التلييني (Tempering) لتخفيف الهشاشة.",
				summaryEn: "Annealing softens, normalizing refines grains, quenching forms martensite, tempering restores toughness."
			},
			{
				id: "mat-ttt",
				titleAr: "مخططات TTT وCCT",
				titleEn: "TTT & CCT Transformation Diagrams",
				priority: "core",
				summaryAr: "تتنبأ بنتائج التبريد المتواصل (مثل لحام HAZ) لتفادي المارتنزيت غير المطبع.",
				summaryEn: "Predict continuous-cooling microstructures in weld HAZ to avoid untempered brittle martensite."
			},
			{
				id: "mat-mech",
				titleAr: "اختبارات الشد والصلادة والصدم",
				titleEn: "Tensile, Hardness & Charpy Impact Testing",
				priority: "applied",
				summaryAr: "قياس Yield/UTS، الاستطالة، HB/HV/HRC، وطاقة امتصاص الكسر Charpy عند درجات الحرارة المنخفضة.",
				summaryEn: "Measure yield/UTS, elongation, HV/HB/HRC, and DBTT via Charpy V-notch impact."
			},
			{
				id: "mat-fat",
				titleAr: "الكلال والزحف والكسر (Fatigue, Creep, Fracture)",
				titleEn: "Fatigue, Creep & Fracture Mechanics",
				priority: "core",
				summaryAr: "الكلال يحدث تحت أحمال دورية (Beach Marks)؛ الزحف عند درجات حرارة عالية وإجهاد مستمر.",
				summaryEn: "Fatigue grows under cyclic stress; creep deforms continuously at elevated temperature."
			},
			{
				id: "mat-bd",
				titleAr: "الكسر الهش vs. اللدن",
				titleEn: "Brittle vs. Ductile Fracture Surfaces",
				priority: "core",
				summaryAr: "اللدن يظهر عنقاً ودمامل (Dimples)؛ الهش لامع حبيبي سريع (Chevron Marks) دون تحذير مسبق.",
				summaryEn: "Ductile fracture shows necking and dimples; brittle fracture displays flat cleavage and chevron marks."
			},
			{
				id: "mat-haz",
				titleAr: "ميتالورجي اللحام والمنطقة المتأثرة بالحرارة (HAZ)",
				titleEn: "Welding Metallurgy & HAZ Sub-Zones",
				priority: "core",
				summaryAr: "تحليل منطقة الحبيبات الخشنة (CGHAZ) والدقيقة (FGHAZ) والانتقالية كأكثر المناطق عرضة للشروخ.",
				summaryEn: "CGHAZ, FGHAZ, and ICHAZ experience sharp hardness/toughness gradients during thermal cycles."
			},
			{
				id: "mat-hic",
				titleAr: "التشقق المستحث بالهيدروجين (HIC)",
				titleEn: "Hydrogen-Induced Cracking (HIC / Cold Cracking)",
				priority: "core",
				summaryAr: "يتطلب: بنية مارتنزيتية صلبة + هيدروجين قابل للانتشار + إجهاد شد. يُمنع بالتسخين المسبق والتجفيف.",
				summaryEn: "Prevented by controlling carbon equivalent (CE), preheat, low-hydrogen consumables, and PWHT."
			},
			{
				id: "mat-corr",
				titleAr: "آليات التآكل المعدني",
				titleEn: "Metallurgical Corrosion Mechanisms",
				priority: "applied",
				summaryAr: "تآكل الحدود الحبيبية (Sensitization في الستانلس)، الجلفاني، التنقر، والشقوق الضيقة.",
				summaryEn: "Intergranular sensitization, galvanic coupling, pitting, and crevice attack."
			},
			{
				id: "mat-meta",
				titleAr: "الفحص الميتالوجرافي (Replica)",
				titleEn: "Metallography & Field Replication",
				priority: "applied",
				summaryAr: "تجهيز وتلميع وحفر العينة مجهرياً لرصد أطوار الزحف أو تدهور الكربيدات في الموقع.",
				summaryEn: "Surface polishing, etching, and acetate replication for in-situ creep-void assessment."
			},
			{
				id: "mat-ndt",
				titleAr: "ربط كل عيب بطريقة NDT المناسبة",
				titleEn: "Flaw-to-NDT Method Selection Matrix",
				priority: "applied",
				summaryAr: "مثال: الشرخ السطحي → PT/MT/ET؛ الداخلي المستوي → UT/PAUT/TOFD؛ المسامية/الخبث → RT.",
				summaryEn: "Surface → PT/MT/ET; planar internal → UT/PAUT/TOFD; volumetric inclusions → RT."
			}
		],
		equations: [{
			titleAr: "مكافئ الكربون (IIW) وعلاقة Hall-Petch",
			titleEn: "Carbon Equivalent (IIW) & Hall-Petch Relation",
			latex: "CE_{\\text{IIW}} = C + \\frac{Mn}{6} + \\frac{Cr+Mo+V}{5} + \\frac{Ni+Cu}{15}",
			assumptionsAr: "مؤشر قابلية اللحام للصلب الكربوني ومنخفض السبيكة (كلما زاد عن ~0.40–0.45 زادت الحاجة للتسخين المسبق).",
			assumptionsEn: "Weldability indicator for carbon/low-alloy steels; values >~0.40–0.45 raise cold-cracking risk.",
			symbols: [
				{
					symbol: "CE",
					meaningAr: "مكافئ الكربون",
					meaningEn: "Carbon equivalent",
					unit: "wt%"
				},
				{
					symbol: "σ_y",
					meaningAr: "إجهاد الخضوع",
					meaningEn: "Yield strength",
					unit: "MPa"
				},
				{
					symbol: "d",
					meaningAr: "متوسط قطر الحبيبة",
					meaningEn: "Average grain diameter",
					unit: "m"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب مكافئ الكربون IIW وتقدير قابلية اللحام",
			titleEn: "Carbon Equivalent Calculation",
			problemAr: "صلب تركيبه: C=0.18%, Mn=1.20%, Cr=0.50%, Mo=0.20%, Ni=0.30%, Cu=0.15%, V=0%. احسب CE.",
			problemEn: "Calculate CE for C=0.18, Mn=1.20, Cr=0.50, Mo=0.20, Ni=0.30, Cu=0.15, V=0 (%wt).",
			stepsAr: ["CE = 0.18 + (1.20/6) + (0.70/5) + (0.45/15) = 0.18 + 0.20 + 0.14 + 0.03 = 0.55%."],
			stepsEn: ["CE = 0.18 + 0.20 + 0.14 + 0.03 = 0.55%."],
			resultAr: "CE = 0.55% (مرتفع — يحتاج تسخيناً مسبقاً وأقطاباً منخفضة الهيدروجين وPWHT محتمل).",
			resultEn: "CE = 0.55% (requires preheat, low-H₂ consumables, and potential PWHT)."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "ما اسم التركيب البلوري للصلب الفريتي عند درجة حرارة الغرفة؟",
				promptEn: "What crystal structure does ferritic steel exhibit at room temperature?",
				hintAr: "مكعب متمركز الجسم.",
				hintEn: "Body-centered cubic.",
				solutionAr: "BCC (مكعب متمركز الجسم).",
				solutionEn: "BCC."
			},
			{
				level: "intermediate",
				promptAr: "عند أي درجة حرارة يتحول البرليت إلى أوستنيت عند التوازن؟",
				promptEn: "At what eutectoid temperature does pearlite transform to austenite?",
				hintAr: "خط A1.",
				hintEn: "A1 line.",
				solutionAr: "727°C.",
				solutionEn: "727°C."
			},
			{
				level: "advanced",
				promptAr: "اشرح العلاقة بين H₂ وCGHAZ والإجهاد المتبقي في تشقق اللحام البارد.",
				promptEn: "Explain how H₂, CGHAZ microstructure, and stress combine to cause cold cracking.",
				hintAr: "مثلث HIC.",
				hintEn: "HIC triad.",
				solutionAr: "يجتمع الهيدروجين المنحل مع مارتنزيت خشن هش وإجهاد انكماش اللحام ليولّد شقاً متأخراً قد يظهر بعد 24–48 ساعة.",
				solutionEn: "Diffusible hydrogen embrittles hard CGHAZ martensite under tensile residual stress, triggering delayed cracks."
			}
		],
		labProtocol: {
			titleAr: "تجربة تحليل: تقييم صلادة HAZ ومطابقة البنية المجهرية",
			titleEn: "Lab Protocol: Weld HAZ Hardness Traverse Evaluation",
			objectiveAr: "رسم توزيع صلادة Vickers (HV10) عبر معدن الأساس وHAZ واللحام.",
			objectiveEn: "Plot HV10 traverse across base metal, HAZ, and weld metal.",
			equipmentAr: [
				"عينة مقطع لحام مصقولة ومحمّضة",
				"جهاز صلادة Vickers",
				"مجهر ضوئي"
			],
			equipmentEn: [
				"Etched weld macro-section",
				"Vickers hardness tester",
				"Optical microscope"
			],
			stepsAr: [
				"جهّز المقطع العرضي بالطحن المتدرج والتلميع الماسي ثم التحميض (Nital 2–5%) لإظهار حدود اللحام وHAZ.",
				"حدد خطوط الفحص المرجعية (أعلى عند السطح، الوسط، وأسفل عند الجذر) وعلّم مواقع القراءات بمسافات قياسية.",
				"سجّل قراءات صلادة Vickers (HV10) عبر معدن الأساس، HAZ (CGHAZ/FGHAZ)، ومعدن اللحام.",
				"ارسم منحنى توزيع الصلادة وقارن أعلى قيمة بحدود الخدمة (مثل 248 HV للخدمة الحامضية Sour Service)."
			],
			stepsEn: [
				"Grind, polish, and etch the weld macro-section (e.g., 2–5% Nital) to reveal fusion lines and HAZ boundaries.",
				"Lay out cap, mid-wall, and root traverse lines with consistent spacing across all metallurgical zones.",
				"Measure Vickers hardness (HV10) across base metal, HAZ (CGHAZ/FGHAZ), and weld metal.",
				"Plot the hardness profile and compare peak HAZ values against governing service limits (e.g., 248 HV10 sour service)."
			],
			interpretationAr: "ارتفاع الصلادة في CGHAZ مؤشر مباشر لعدم كفاية التسخين المسبق أو PWHT.",
			interpretationEn: "Hardness spikes in CGHAZ indicate insufficient preheat or tempering.",
			acceptanceNoteAr: "تُراجع حدود الصلادة حسب مواصفة الخدمة (مثل NACE MR0175/ISO 15156).",
			acceptanceNoteEn: "Verify exact hardness limits per governing service spec (e.g., NACE MR0175)."
		},
		standardsScope: [{
			code: "ASM Vol 1 & 9",
			scopeAr: "خواص المعادن والميتالوجرافيا.",
			scopeEn: "Metal properties and metallography.",
			editionNoteAr: "مراجع أكاديمية أساسية.",
			editionNoteEn: "Core academic handbooks."
		}, {
			code: "ASTM E8 / E18 / E23",
			scopeAr: "اختبارات الشد والصلادة والصدم القياسية.",
			scopeEn: "Standard tensile, hardness, and Charpy impact tests.",
			editionNoteAr: "راجع آخر إصدار ASTM.",
			editionNoteEn: "Check current ASTM edition."
		}],
		references: [{
			title: "Materials Science and Engineering: An Introduction",
			authorOrBody: "William D. Callister",
			relevanceAr: "المرجع الجامعي القياسي للأطوار والعيوب.",
			relevanceEn: "Standard university textbook."
		}, {
			title: "ASM Handbook, Vol. 17",
			authorOrBody: "ASM International",
			relevanceAr: "ربط العيوب بطرق الفحص.",
			relevanceEn: "NDE flaw linkage."
		}],
		glossary: [{
			termEn: "HAZ",
			termAr: "المنطقة المتأثرة بالحرارة",
			definitionAr: "جزء من معدن الأساس لم ينصهر لكن تغيرت بنيته بفعل حرارة اللحام.",
			definitionEn: "Unmelted base metal altered thermally by welding."
		}, {
			termEn: "Sensitization",
			termAr: "التحسس الحبيبي",
			definitionAr: "ترسب كربيدات الكروم عند حدود الحبيبات ما يُضعف مقاومة الستانلس للتآكل.",
			definitionEn: "Chromium carbide precipitation depleting grain-boundary corrosion resistance."
		}],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: تحليل فشل (Failure Analysis) لكسر عمود دوار",
			titleEn: "Capstone: Root-Cause Failure Analysis of a Fractured Shaft",
			briefAr: "صنف نمط الكسر، ارسم خريطة الفحوصات الميكانيكية والميتالوجرافية، واختر طريقة NDT الوقائية.",
			briefEn: "Identify fracture mode, outline tensile/hardness/metallography plan, and recommend preventive NDT.",
			deliverablesAr: [
				"تحليل صور السطح المكسور",
				"خطة فحوصات معملية",
				"توصية NDT وقائية"
			],
			deliverablesEn: [
				"Fractography diagnosis",
				"Lab test plan",
				"Preventive NDT strategy"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أي بنية تتكوّن عند التبريد السريع (Quenching) للصلب الكربوني من طور الأوستنيت؟",
				promptEn: "Rapid quenching of austenitic carbon steel forms:",
				optionsAr: [
					"فريت",
					"مارتنزيت",
					"برليت خشن",
					"نحاس نقي"
				],
				optionsEn: [
					"Ferrite",
					"Martensite",
					"Coarse pearlite",
					"Pure copper"
				],
				correctIndex: 1,
				answerAr: "مارتنزيت (BCT) صلد وهش.",
				answerEn: "Hard, brittle BCT martensite."
			},
			{
				type: "numeric",
				promptAr: "احسب CE لصلب C=0.20%, Mn=1.20%, Cr=0, Mo=0, V=0, Ni=0, Cu=0.",
				promptEn: "Compute CE for C=0.20%, Mn=1.20% (others zero).",
				answerAr: "0.20 + (1.20/6) = 0.40%.",
				answerEn: "0.40%."
			},
			{
				type: "essay",
				promptAr: "كيف تقلل المعالجة الحرارية بعد اللحام (PWHT) من خطر الشروخ؟",
				promptEn: "How does PWHT reduce cracking susceptibility?",
				answerAr: "تخفف الإجهادات المتبقية بنحو 80–90%، تطرد الهيدروجين، وتليّن المارتنزيت الهش لاستعادة المتانة.",
				answerEn: "Relaxes residual stresses, drives out hydrogen, and tempers brittle martensite."
			}
		],
		technicalReviewNoteAr: "تأكد من عدم تجاوز درجة PWHT خط Ac1 لتفادي إعادة تكوين الأوستنيت والمارتنزيت.",
		technicalReviewNoteEn: "Keep PWHT soak temperatures strictly below Ac1 to prevent re-austenitization."
	},
	"book-intro": {
		bookId: "book-intro",
		priorityTier: 3,
		auditGapLabelAr: "أولوية ثالثة · تعزيز QA/QC، POD، الإحصاء وأخلاقيات المهنة",
		auditGapLabelEn: "Priority 3 · Strengthen QA/QC, POD, stats & ethics",
		targetStudyHours: 18,
		learningObjectivesAr: [
			"تمييز مفاهيم QA وQC، المعايرة والتحقق، والتأهيل والشهادة والترخيص.",
			"شرح احتمال الاكتشاف (POD) واحتمال الإنذار الكاذب وموثوقية المفتشين (R&R).",
			"إعداد إجراءات فحص وتقارير عدم مطابقة (NCR) والالتزام بأخلاقيات المهنة."
		],
		learningObjectivesEn: [
			"Distinguish QA vs. QC, calibration vs. verification, and qualification vs. certification.",
			"Interpret Probability of Detection (POD), false-call rate, and repeatability/reproducibility.",
			"Author inspection procedures, manage NCRs, and uphold engineering ethics."
		],
		deepTopics: [
			{
				id: "in-hist",
				titleAr: "تاريخ تطور NDT",
				titleEn: "Historical Evolution of NDT",
				priority: "applied",
				summaryAr: "من اختبار صوت المطرقة واختبارات الزيت والطباشير إلى الذكاء الاصطناعي وPAUT/CT الرقمي.",
				summaryEn: "From tap testing and oil-whiting to modern PAUT, DR, CT, and digital twins."
			},
			{
				id: "in-qaqc",
				titleAr: "أساسيات QA وQC",
				titleEn: "Quality Assurance vs. Quality Control",
				priority: "core",
				summaryAr: "QA وقائي يركز على النظام والعملية؛ QC تصحيحي يركز على قياس المنتج النهائي.",
				summaryEn: "QA prevents defects via system control; QC detects defects via inspection/testing."
			},
			{
				id: "in-cal",
				titleAr: "الفرق بين Calibration وVerification",
				titleEn: "Calibration vs. Verification",
				priority: "core",
				summaryAr: "المعايرة تُجرى ضد مرجع قابل للتتبع (ISO 17025) وتقيس عدم اليقين؛ التحقق يؤكد جاهزية الجهاز قبل الفحص.",
				summaryEn: "Calibration establishes traceability & uncertainty; verification confirms routine readiness."
			},
			{
				id: "in-pod",
				titleAr: "احتمال الاكتشاف (POD)",
				titleEn: "Probability of Detection (POD)",
				priority: "core",
				summaryAr: "منحنى POD يحدد احتمالية رصد عيب بحجم معين، والمقياس المعتمد غالباً هو a₉₀/₉₅.",
				summaryEn: "Statistical curve relating flaw size to detection likelihood (often cited as a₉₀/₉₅)."
			},
			{
				id: "in-fcp",
				titleAr: "احتمال الإنذار الكاذب (False Call)",
				titleEn: "False Call Probability (FCP)",
				priority: "core",
				summaryAr: "ارتفاع الإنذارات الكاذبة يضاعف تكلفة الإصلاح دون داعٍ؛ يجب موازنة الحساسية مع الدقة.",
				summaryEn: "Balancing true detection against costly false rejections in ROC curves."
			},
			{
				id: "in-rr",
				titleAr: "الموثوقية والتكرارية (R&R)",
				titleEn: "Reliability, Repeatability & Reproducibility",
				priority: "core",
				summaryAr: "Repeatability لنفس المفتش بنفس الجهاز؛ Reproducibility بين مفتشين مختلفين.",
				summaryEn: "Repeatability (same inspector) vs. reproducibility (across inspectors/equipment)."
			},
			{
				id: "in-stat",
				titleAr: "أساسيات الإحصاء في تحليل النتائج",
				titleEn: "Statistical Analysis & Uncertainty Basics",
				priority: "core",
				summaryAr: "حساب المتوسط والانحراف المعياري وفترة الثقة 95% لتقدير دقة القياس.",
				summaryEn: "Mean, standard deviation, and expanded measurement uncertainty (k=2 ≈ 95%).",
				formulaLatex: "u_c = \\sqrt{u_A^2 + u_B^2}, \\quad U = k \\cdot u_c"
			},
			{
				id: "in-proc",
				titleAr: "كتابة إجراءات الفحص (Inspection Procedures)",
				titleEn: "Writing Defensible NDT Procedures",
				priority: "applied",
				summaryAr: "يجب أن يتضمن الإجراء: النطاق، المرجع، الأجهزة، المعايرة، المسح، معايير القبول، وسلامة العمل.",
				summaryEn: "Scope, references, equipment, calibration, scan plan, acceptance criteria, and safety."
			},
			{
				id: "in-rep",
				titleAr: "إعداد تقارير الفحص",
				titleEn: "Examination Report Traceability",
				priority: "applied",
				summaryAr: "توقيع المفتش المؤهل، رقم القطعة، الرسم المرجعي، الأجهزة، والقرار النهائي دون غموض.",
				summaryEn: "Traceable serial numbers, drawings, qualified signatures, and unambiguous dispositions."
			},
			{
				id: "in-qca",
				titleAr: "Qualification vs. Certification vs. Authorization",
				titleEn: "Qualification, Certification & Authorization",
				priority: "core",
				summaryAr: "التأهيل إثبات كفاءة وتدريب؛ الشهادة وثيقة رسمية؛ الترخيص (Authorization) منح صاحب العمل حق التوقيع.",
				summaryEn: "Qualification proves skill; certification attests it; employer authorization grants work release."
			},
			{
				id: "in-comp",
				titleAr: "نظام توثيق كفاءة المفتشين",
				titleEn: "Inspector Competency Records",
				priority: "applied",
				summaryAr: "سجلات ساعات الخبرة، اختبارات النظر السنوية، وسجلات إعادة التأهيل.",
				summaryEn: "Experience logs, annual vision checks, and recertification records."
			},
			{
				id: "in-ncr",
				titleAr: "إدارة عدم المطابقة (NCR)",
				titleEn: "Non-Conformance Report (NCR) Management",
				priority: "applied",
				summaryAr: "رصد، عزل، تحليل السبب الجذري، خطة التصحيح (CAPA)، وإعادة التحقق والإغلاق.",
				summaryEn: "Identify, quarantine, root-cause, disposition, CAPA, and close-out verification."
			},
			{
				id: "in-rbi",
				titleAr: "مقدمة في Risk-Based Inspection",
				titleEn: "Foundations of RBI",
				priority: "applied",
				summaryAr: "ترتيب الأولويات استناداً للمخاطر وليس الفواصل الزمنية الثابتة وحدها.",
				summaryEn: "Risk-prioritized planning complementing time-based statutory schedules."
			},
			{
				id: "in-eth",
				titleAr: "أخلاقيات المهنة والمسؤولية الهندسية",
				titleEn: "Engineering Ethics & Independence",
				priority: "core",
				summaryAr: "يحظر تزوير القراءات أو توقيع تقارير لم يتم فحصها أو الرضوخ لضغوط الإنتاج على حساب السلامة.",
				summaryEn: "Zero tolerance for falsified logs, rubber-stamped reports, or compromising safety."
			}
		],
		equations: [{
			titleAr: "عدم اليقين الموسع (GUM)",
			titleEn: "Combined & Expanded Measurement Uncertainty",
			latex: "u_c = \\sqrt{u_A^2 + u_B^2}, \\qquad U = k \\cdot u_c",
			assumptionsAr: "المكونات المستقلة للخطأ؛ عادة k = 2 يمنح مستوى ثقة تقريباً 95%.",
			assumptionsEn: "Uncorrelated uncertainty sources; coverage factor k = 2 approximates 95% confidence.",
			symbols: [
				{
					symbol: "u_A",
					meaningAr: "عدم يقين إحصائي (النوع A)",
					meaningEn: "Type A repeatability",
					unit: "same as X"
				},
				{
					symbol: "u_B",
					meaningAr: "عدم يقين من المعايرة/المواصفة (النوع B)",
					meaningEn: "Type B calibration/spec",
					unit: "same as X"
				},
				{
					symbol: "U",
					meaningAr: "عدم اليقين الموسع",
					meaningEn: "Expanded uncertainty",
					unit: "same as X"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب عدم اليقين الموسع لقراءة سمك بالموجات فوق الصوتية",
			titleEn: "UT Thickness Uncertainty Calculation",
			problemAr: "u_A = 0.06 mm (تكرارية)، u_B = 0.08 mm (معايرة). احسب U عند k = 2.",
			problemEn: "Given u_A = 0.06 mm and u_B = 0.08 mm, compute expanded uncertainty U (k = 2).",
			stepsAr: ["u_c = √(0.06² + 0.08²) = √0.01 = 0.10 mm.", "U = 2 × 0.10 = ±0.20 mm."],
			stepsEn: ["u_c = √(0.0036 + 0.0064) = 0.10 mm.", "U = 2 × 0.10 = ±0.20 mm."],
			resultAr: "U = ±0.20 mm (مستوى ثقة ~95%).",
			resultEn: "U = ±0.20 mm (~95% confidence)."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "ما الفرق بين التأهيل (Qualification) والترخيص (Authorization)؟",
				promptEn: "Distinguish Qualification from Authorization.",
				hintAr: "الكفاءة vs. الصلاحية.",
				hintEn: "Competence vs. work sign-off.",
				solutionAr: "التأهيل يثبت المهارة والمعرفة؛ الترخيص يمنح المفتش صلاحية رسمية لأداء العمل وتوقيع التقارير لصالح صاحب العمل.",
				solutionEn: "Qualification proves skill; authorization grants formal permission to inspect and sign."
			},
			{
				level: "intermediate",
				promptAr: "إذا ارتفع معدل False Calls في فحص خط أنابيب، فما الأثر المالي؟",
				promptEn: "What is the operational cost of high false-call probability?",
				hintAr: "إصلاح غير ضروري.",
				hintEn: "Unnecessary rework.",
				solutionAr: "إيقاف الخط وإجراء إصلاحات غير ضرورية رغم سلامة الوصلة.",
				solutionEn: "Unnecessary downtime, excavation, and weld rework."
			},
			{
				level: "advanced",
				promptAr: "احسب U عند k = 2 إذا كان u_A = 0.09 mm وu_B = 0.12 mm.",
				promptEn: "Calculate U (k = 2) for u_A = 0.09 mm, u_B = 0.12 mm.",
				hintAr: "مثلث 3-4-5.",
				hintEn: "3-4-5 right triangle.",
				solutionAr: "u_c = 0.15 mm ⇒ U = ±0.30 mm.",
				solutionEn: "U = ±0.30 mm."
			}
		],
		labProtocol: {
			titleAr: "تمرين تطبيقي: كتابة إجراء NCR وتحليل سبب جذري",
			titleEn: "Lab Protocol: Writing a Complete NCR & Root-Cause Analysis",
			objectiveAr: "تطبيق دورة الإغلاق: احتواء → سبب جذري → إجراء تصحيحي → تحقق.",
			objectiveEn: "Execute full containment, 5-Why RCA, CAPA, and verification closure.",
			equipmentAr: [
				"نموذج NCR",
				"سجل معايير القبول",
				"نموذج 5-Why"
			],
			equipmentEn: [
				"NCR template",
				"Applicable code extract",
				"5-Why worksheet"
			],
			stepsAr: [
				"وثق عدم المطابقة بالصور والقياسات.",
				"عزل القطعة وتحديد القرار الهندسي.",
				"تحليل السبب الجذري لمنع التكرار.",
				"إعادة الفحص والتوقيع على الإغلاق."
			],
			stepsEn: [
				"Document non-conformance with measured facts.",
				"Quarantine item and assign disposition.",
				"Run 5-Why RCA for systemic CAPA.",
				"Re-inspect and close NCR."
			],
			interpretationAr: "تجنب لوم الأفراد وحلّل ثغرات النظام والتدريب والمواد.",
			interpretationEn: "Focus RCA on process/system gaps rather than individual blame.",
			acceptanceNoteAr: "تُطبق متطلبات ISO 9712 أو SNT-TC-1A حسب تعاقد المشروع.",
			acceptanceNoteEn: "Apply ISO 9712 or SNT-TC-1A strictly per contractual requirements."
		},
		standardsScope: [{
			code: "ISO 9712 / SNT-TC-1A",
			scopeAr: "تأهيل واعتماد موظفي الاختبارات غير الإتلافية.",
			scopeEn: "NDT personnel qualification and certification.",
			editionNoteAr: "الفرق الجوهري: جهة خارجية مستقلة vs. نظام صاحب العمل.",
			editionNoteEn: "Third-party vs. employer-based scheme."
		}, {
			code: "ISO/IEC 17025",
			scopeAr: "كفاءة مختبرات الاختبار والمعايرة.",
			scopeEn: "Competence of testing and calibration laboratories.",
			editionNoteAr: "تتطلب تقدير عدم اليقين.",
			editionNoteEn: "Mandates uncertainty reporting."
		}],
		references: [{
			title: "Introduction to Nondestructive Testing",
			authorOrBody: "Paul E. Mix",
			relevanceAr: "أسس هندسة الجودة واختيار طرق الفحص.",
			relevanceEn: "Strong engineering fundamentals."
		}, {
			title: "NPTEL / NIT Trichy NDT Syllabi",
			authorOrBody: "IIT Madras / NIT Trichy",
			relevanceAr: "هيكل أكاديمي متكامل لمرحلة البكالوريوس والماجستير.",
			relevanceEn: "Academic curriculum benchmark."
		}],
		glossary: [{
			termEn: "POD (Probability of Detection)",
			termAr: "احتمال الاكتشاف",
			definitionAr: "احتمالية كشف عيب بحجم معين عند تطبيق إجراء فحص محدد.",
			definitionEn: "Statistical likelihood of detecting a flaw of given size."
		}, {
			termEn: "NCR",
			termAr: "تقرير عدم مطابقة",
			definitionAr: "وثيقة رسمية ترصد مخالفة لمواصفة أو كود وتتابع إغلاقها.",
			definitionEn: "Formal record documenting deviation from specification until resolved."
		}],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: صياغة دليل جودة مصغر لمختبر NDT",
			titleEn: "Capstone: Mini Quality Manual for an NDT Lab",
			briefAr: "صمم هيكل صلاحيات Level I/II/III، مصفوفة اختيار الطرق، نظام إدارة NCR، وسياسة أخلاقيات المهنة.",
			briefEn: "Draft roles, method-selection matrix, NCR workflow, calibration schedule, and ethics charter.",
			deliverablesAr: [
				"مصفوفة صلاحيات",
				"خطة معايرة سنوية",
				"ميثاق نزاهة وأخلاقيات"
			],
			deliverablesEn: [
				"Level I/II/III matrix",
				"Annual calibration log",
				"Inspector ethics charter"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "أي جهة تصدر الشهادة في نظام ISO 9712؟",
				promptEn: "Under ISO 9712, who issues the certification?",
				optionsAr: [
					"جهة خارجية مستقلة معتمدة",
					"المفتش لنفسه",
					"مقاول اللحام",
					"المخزن"
				],
				optionsEn: [
					"Independent third-party body",
					"Self-declared",
					"Welding contractor",
					"Warehouse"
				],
				correctIndex: 0,
				answerAr: "جهة اعتماد خارجية مستقلة.",
				answerEn: "Independent accredited third-party certification body."
			},
			{
				type: "numeric",
				promptAr: "احسب u_c إذا كان u_A = 0.03 وu_B = 0.04.",
				promptEn: "Compute u_c for u_A = 0.03, u_B = 0.04.",
				answerAr: "√(0.0009 + 0.0016) = 0.05.",
				answerEn: "0.05."
			},
			{
				type: "essay",
				promptAr: "ما الفرق بين Verification وCalibration؟",
				promptEn: "Compare Verification against Calibration.",
				answerAr: "المعايرة تقارن الجهاز بمرجع قياسي دولي وتحدد الخطأ وعدم اليقين؛ التحقق فحص وظيفي دوري للتأكد من بقاء الجهاز ضمن الحدود المقبولة.",
				answerEn: "Calibration quantifies bias/uncertainty vs. traceable standards; verification checks routine operational acceptability."
			}
		],
		technicalReviewNoteAr: "إخلاء مسؤولية أكاديمي: هذا المحتوى تعليمي ولا يُعد شهادة اعتماد من ASNT أو ISO.",
		technicalReviewNoteEn: "Academic notice: educational study content only, not an accredited ASNT/ISO certificate."
	},
	"book-welding-codes": {
		bookId: "book-welding-codes",
		priorityTier: 2,
		auditGapLabelAr: "أولوية ثانية · تعزيز رموز اللحام وWPS/PQR وHeat Input",
		auditGapLabelEn: "Priority 2 · Expand welding symbols, WPS/PQR & heat input",
		targetStudyHours: 24,
		learningObjectivesAr: [
			"قراءة رموز اللحام وتصميم الوصلات وأوضاع اللحام (1G–6G).",
			"حساب Heat Input والتمييز بين المتغيرات الأساسية وغير الأساسية في WPS/PQR.",
			"مقارنة معايير القبول في ASME Sec VIII وB31.3 وAWS D1.1 وAPI 1104."
		],
		learningObjectivesEn: [
			"Read welding symbols, joint preparations, and welding positions (1G–6G).",
			"Compute arc heat input and classify essential/non-essential WPS/PQR variables.",
			"Compare weld acceptance tables across ASME VIII, B31.3, AWS D1.1, and API 1104."
		],
		deepTopics: [
			{
				id: "wc-sym",
				titleAr: "رموز اللحام وقراءة الرسومات (AWS A2.4 / ISO 2553)",
				titleEn: "Welding Symbols & Drawing Reading",
				priority: "core",
				summaryAr: "تحديد جانب السهم والجانب الآخر، نوع اللحام، المقاس، والطول والتباعد.",
				summaryEn: "Arrow-side vs. other-side placement, weld type, leg/throat size, and pitch."
			},
			{
				id: "wc-jnt",
				titleAr: "تصميم الوصلات وتجهيز الحواف",
				titleEn: "Joint Design & Edge Prep",
				priority: "core",
				summaryAr: "Butt, T, Lap, Corner, Edge — تأثير زاوية الشطف وفجوة الجذر في خطر نقص الاختراق.",
				summaryEn: "Bevel angle, root face, and root gap directly govern penetration and fusion."
			},
			{
				id: "wc-pos",
				titleAr: "أوضاع اللحام (1G–6G / 1F–4F)",
				titleEn: "Welding Positions",
				priority: "core",
				summaryAr: "يُعد وضع 6G (أنبوب مائل 45°) الأكثر شمولاً لتأهيل اللحامين.",
				summaryEn: "6G inclined pipe tests flat, vertical, and overhead progression simultaneously."
			},
			{
				id: "wc-cons",
				titleAr: "تصنيف مستهلكات اللحام (AWS SFA)",
				titleEn: "Welding Consumables Classification",
				priority: "applied",
				summaryAr: "فك شفرة E7018 (مقاومة شد 70 ksi، كل الأوضاع، منخفض الهيدروجين).",
				summaryEn: "Decode designations such as E7018, ER70S-6, and E6010."
			},
			{
				id: "wc-pre",
				titleAr: "التسخين المسبق وحرارة ما بين الطبقات (Interpass)",
				titleEn: "Preheat & Interpass Temperature Control",
				priority: "core",
				summaryAr: "التحكم بالتسخين يبطئ التبريد؛ وضبط Interpass الأعلى يمنع تضخم الحبيبات وتدهور المتانة.",
				summaryEn: "Minimum preheat curbs cold cracking; max interpass guards HAZ toughness."
			},
			{
				id: "wc-hi",
				titleAr: "حسابات الدخل الحراري (Heat Input)",
				titleEn: "Heat Input Calculations",
				priority: "core",
				summaryAr: "تتناسب الطاقة الحرارية طردياً مع الجهد والتيار وكفاءة العملية وعكسياً مع سرعة اللحام.",
				summaryEn: "Arc energy scales with V×I×η divided by travel speed.",
				formulaLatex: "HI = \\eta \\cdot \\frac{V \\cdot I \\cdot 60}{1000 \\cdot v} \\;\\;(\\text{kJ/mm})"
			},
			{
				id: "wc-wps",
				titleAr: "إعداد WPS",
				titleEn: "WPS Development",
				priority: "core",
				summaryAr: "وثيقة العمل الميدانية التي توضح نطاقات التيار والجهد والسلك والحرارة لكل وصلة.",
				summaryEn: "Written instruction defining qualified parameter ranges for production welders."
			},
			{
				id: "wc-pqr",
				titleAr: "تأهيل PQR",
				titleEn: "PQR Qualification & Mechanical Testing",
				priority: "core",
				summaryAr: "إثبات مخبري بالشد والثني والصدم يؤكد صلاحية الإجراء الملحوم فعلياً.",
				summaryEn: "Record of actual test-coupon variables plus tensile/bend/impact test results."
			},
			{
				id: "wc-wpq",
				titleAr: "تأهيل أداء اللحامين (WPQ)",
				titleEn: "Welder Performance Qualification (WPQ)",
				priority: "applied",
				summaryAr: "يختبر مهارة اللحام اليدوية عبر RT أو اختبارات الثني ويبقى سارياً مع الاستمرارية.",
				summaryEn: "Verifies individual welder skill and continuity limits."
			},
			{
				id: "wc-var",
				titleAr: "المتغيرات الأساسية وغير الأساسية والتكميلية",
				titleEn: "Essential, Supplementary & Non-Essential Variables",
				priority: "core",
				summaryAr: "تغيير أي متغير أساسي يفرض إعادة تأهيل PQR جديدة بالكامل.",
				summaryEn: "Changing an essential variable invalidates the PQR and requires requalification."
			},
			{
				id: "wc-rep",
				titleAr: "إجراءات لحام الإصلاح (Repair Welding)",
				titleEn: "Repair Welding Controls",
				priority: "applied",
				summaryAr: "تحديد عمق الحفر، الفحص بـ MT/PT قبل اللحام، ثم إعادة الفحص النهائي وPWHT إن لزم.",
				summaryEn: "Excavate defect, MT/PT verify clean groove, re-weld under qualified WPS, re-NDE."
			},
			{
				id: "wc-map",
				titleAr: "خرائط اللحام والتتبع (Weld Maps)",
				titleEn: "Weld Maps & Traceability",
				priority: "applied",
				summaryAr: "ربط كل وصلة برقم الصبة (Heat Number) ورمز اللحام وWPS وتقارير NDT.",
				summaryEn: "End-to-end linkage between heat numbers, welder stamps, WPS, and NDT logs."
			},
			{
				id: "wc-rev",
				titleAr: "مراجعة تقارير اللحام",
				titleEn: "Weld Record Review Checklist",
				priority: "applied",
				summaryAr: "التدقيق على نطاق السماكة وP-Number وF-Number ودرجات حرارة التسخين.",
				summaryEn: "Verify thickness ranges, P-/F-numbers, and impact/PWHT alignment."
			},
			{
				id: "wc-cmp",
				titleAr: "مقارنة معايير القبول في الأكواد المختلفة",
				titleEn: "Cross-Code Acceptance Matrix",
				priority: "core",
				summaryAr: "تختلف حدود الشوائب والمسامية والتقوية بين AWS D1.1 وASME VIII وAPI 1104 وB31.3.",
				summaryEn: "Never interchange acceptance limits across codes without explicit specification basis."
			}
		],
		equations: [{
			titleAr: "معادلة الدخل الحراري (Heat Input)",
			titleEn: "Arc Heat Input Formula",
			latex: "HI = \\eta \\cdot \\frac{V \\cdot I \\cdot 60}{1000 \\cdot v}",
			assumptionsAr: "قيمة الكفاءة الحرارية η حسب ASME/EN (مثلاً SMAW ≈ 0.80، GTAW ≈ 0.60، SAW ≈ 1.00).",
			assumptionsEn: "Thermal efficiency η varies by process (SMAW ≈ 0.80, GTAW ≈ 0.60, SAW ≈ 1.00).",
			symbols: [
				{
					symbol: "HI",
					meaningAr: "الدخل الحراري",
					meaningEn: "Heat input",
					unit: "kJ/mm"
				},
				{
					symbol: "V",
					meaningAr: "جهد القوس",
					meaningEn: "Arc voltage",
					unit: "V"
				},
				{
					symbol: "I",
					meaningAr: "تيار اللحام",
					meaningEn: "Welding current",
					unit: "A"
				},
				{
					symbol: "v",
					meaningAr: "سرعة التقدم",
					meaningEn: "Travel speed",
					unit: "mm/min"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب الدخل الحراري لوصلة SMAW",
			titleEn: "SMAW Heat Input Calculation",
			problemAr: "V = 24 V، I = 120 A، v = 150 mm/min، η = 0.80. احسب HI بـ kJ/mm.",
			problemEn: "Calculate HI (kJ/mm) for SMAW at 24 V, 120 A, 150 mm/min, η = 0.80.",
			stepsAr: ["HI = 0.80 × (24 × 120 × 60) / (1000 × 150) = 0.80 × 1.152 = 0.92 kJ/mm."],
			stepsEn: ["HI = 0.80 × 172,800 / 150,000 = 0.92 kJ/mm."],
			resultAr: "HI = 0.92 kJ/mm.",
			resultEn: "HI = 0.92 kJ/mm."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "ماذا يرمز الرقم 70 في القطب E7018؟",
				promptEn: "What does \"70\" signify in electrode E7018?",
				hintAr: "مقاومة الشد بالوحدة الإمبريالية.",
				hintEn: "Tensile strength (ksi).",
				solutionAr: "الحد الأدنى لمقاومة الشد = 70 ksi (~483 MPa).",
				solutionEn: "Minimum tensile strength of 70 ksi (~483 MPa)."
			},
			{
				level: "intermediate",
				promptAr: "ماذا يحدث لـ HI إذا تضاعفت سرعة اللحام؟",
				promptEn: "How does HI change if travel speed doubles?",
				hintAr: "علاقة عكسية.",
				hintEn: "Inversely proportional.",
				solutionAr: "ينخفض الدخل الحراري إلى النصف.",
				solutionEn: "Heat input halves."
			},
			{
				level: "advanced",
				promptAr: "احسب HI لعملية SAW بجهد 30 V وتيار 450 A وسرعة 450 mm/min (η=1.0).",
				promptEn: "Compute HI for SAW at 30 V, 450 A, 450 mm/min (η = 1.0).",
				hintAr: "30 × 60 / 1000.",
				hintEn: "Current cancels speed.",
				solutionAr: "HI = 1.80 kJ/mm.",
				solutionEn: "1.80 kJ/mm."
			}
		],
		labProtocol: {
			titleAr: "تمرين تطبيقي: مراجعة WPS/PQR واكتشاف 3 مخالفات متغيرات",
			titleEn: "Lab Protocol: WPS/PQR Compliance Audit Exercise",
			objectiveAr: "مقارنة WPS ميدانية مع PQR المؤهلة للتحقق من P-Number والسماكة وHeat Input.",
			objectiveEn: "Audit a draft WPS against its supporting PQR for P-No, thickness range, and heat input.",
			equipmentAr: [
				"نسخة WPS مسودة",
				"نسخة PQR مرجعية",
				"ملخص ASME Sec IX"
			],
			equipmentEn: [
				"Draft WPS",
				"Supporting PQR",
				"ASME Sec IX quick table"
			],
			stepsAr: [
				"تحقق من P-Number للمعدن الأساسي.",
				"تحقق من نطاق السماكة المؤهل (عادة 2×t).",
				"قارن الحد الأقصى للدخل الحراري مع اختبار الصدم إن وجد."
			],
			stepsEn: [
				"Check base-metal P-number.",
				"Verify qualified thickness range.",
				"Check max heat input against impact-tested PQR."
			],
			interpretationAr: "أي تجاوز في متغير أساسي يوقف الإنتاج فوراً لحين التأهيل.",
			interpretationEn: "Essential-variable breaches require halting production until requalified.",
			acceptanceNoteAr: "راجع آخر إصدار من ASME Sec IX / AWS D1.1 قبل اعتماد أي WPS.",
			acceptanceNoteEn: "Verify latest ASME IX / AWS D1.1 edition before issuing production WPS."
		},
		standardsScope: [{
			code: "ASME Sec IX",
			scopeAr: "تأهيل إجراءات اللحام (WPS/PQR) وأداء اللحامين (WPQ).",
			scopeEn: "Welding procedure and welder qualification.",
			editionNoteAr: "تحقق من أحدث إصدار BPVC.",
			editionNoteEn: "Check current BPVC edition."
		}, {
			code: "API 1104",
			scopeAr: "لحام خطوط أنابيب النفط والغاز ومعايير القبول.",
			scopeEn: "Pipeline welding & RT/UT/VT acceptance.",
			editionNoteAr: "مختلف عن ASME VIII.",
			editionNoteEn: "Distinct from vessel codes."
		}],
		references: [{
			title: "AWS Welding Handbook, Vol. 1",
			authorOrBody: "AWS",
			relevanceAr: "موسوعة عمليات اللحام والمعادن.",
			relevanceEn: "Foundational welding science."
		}, {
			title: "ASME BPVC Section IX",
			authorOrBody: "ASME",
			relevanceAr: "مرجع التأهيل الرسمي.",
			relevanceEn: "Qualification standard."
		}],
		glossary: [{
			termEn: "WPS / PQR",
			termAr: "مواصفة إجراء اللحام / سجل التأهيل",
			definitionAr: "WPS تعليمات العمل؛ PQR سجل الاختبار المعملي الداعم لها.",
			definitionEn: "WPS instructs welders; PQR proves the recipe passed testing."
		}, {
			termEn: "Heat Input",
			termAr: "الدخل الحراري",
			definitionAr: "الطاقة الكهربائية المنقولة لكل وحدة طول من اللحام.",
			definitionEn: "Energy deposited per unit length of weld."
		}],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: ملف خريطة لحام وWPS لخط أنابيب 16 بوصة",
			titleEn: "Capstone: Weld Map & WPS Audit Package (16\" Line)",
			briefAr: "أعد خريطة لحام كاملة تتضمن ربط الصبات وأرقام اللحامين وتقارير NDT ومعيار القبول المختار.",
			briefEn: "Assemble weld map, heat traceability, WPS check, and NDT matrix for a spool.",
			deliverablesAr: [
				"خريطة لحام مرمّزة",
				"حسابات HI",
				"نموذج مراجعة PQR"
			],
			deliverablesEn: [
				"Numbered weld map",
				"HI sheet",
				"PQR review checklist"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "تغيير متغير أساسي (Essential Variable) في WPS يتطلب:",
				promptEn: "Changing an essential variable requires:",
				optionsAr: [
					"تعديل كتابي فقط",
					"إعادة تأهيل PQR جديدة",
					"لا شيء",
					"فحص بصري فقط"
				],
				optionsEn: [
					"Editorial note",
					"New PQR requalification",
					"Nothing",
					"VT only"
				],
				correctIndex: 1,
				answerAr: "إعادة تأهيل PQR جديدة بالكامل.",
				answerEn: "Full PQR requalification."
			},
			{
				type: "numeric",
				promptAr: "احسب HI لعملية GTAW (η=0.60)، 12 V، 100 A، v = 90 mm/min.",
				promptEn: "Find HI for GTAW (η=0.60), 12 V, 100 A, 90 mm/min.",
				answerAr: "0.60 × (12×100×60)/(1000×90) = 0.48 kJ/mm.",
				answerEn: "0.48 kJ/mm."
			},
			{
				type: "essay",
				promptAr: "فرّق بين PQR وWPQ.",
				promptEn: "Contrast PQR against WPQ.",
				answerAr: "يثبت PQR صلاحية الوصفة الهندسية ومقاومتها الميكانيكية؛ بينما يثبت WPQ مهارة اللحام اليدوية.",
				answerEn: "PQR qualifies the engineering procedure; WPQ qualifies individual welder skill."
			}
		],
		technicalReviewNoteAr: "تخضع إجراءات اللحام والإصلاح لموافقة مهندس لحام معتمد ومراجعة المالك.",
		technicalReviewNoteEn: "Production and repair WPSs require authorized welding engineering approval."
	},
	"book-coating-qaqc": {
		bookId: "book-coating-qaqc",
		priorityTier: 3,
		auditGapLabelAr: "أولوية ثالثة · استكمال تجهيز السطح، الأملاح، الالتصاق، وتحليل DFT",
		auditGapLabelEn: "Priority 3 · Expand surface prep, salts, adhesion & DFT stats",
		targetStudyHours: 20,
		learningObjectivesAr: [
			"تمييز آليات التآكل والسلسلة الجلفانية ومبادئ الحماية الكاثودية.",
			"ضبط تجهيز السطح (Abrasive Blasting)، خشونة السطح، الأملاح الذائبة، ونقطة الندى.",
			"حساب WFT/DFT وتطبيق التحليل الإحصائي لسمك الفيلم واختبار الالتصاق وHoliday."
		],
		learningObjectivesEn: [
			"Classify corrosion modes, galvanic series, and cathodic protection basics.",
			"Control abrasive blasting, surface profile, soluble salts, and dew-point margin.",
			"Calculate WFT/DFT, apply DFT statistics, and run adhesion/holiday tests."
		],
		deepTopics: [
			{
				id: "cc-types",
				titleAr: "أنواع التآكل وتصنيفها",
				titleEn: "Corrosion Classification",
				priority: "core",
				summaryAr: "منتظم، تنقري، شقي، جلفاني، تحت العزل، وتآكل تعرية.",
				summaryEn: "Uniform, pitting, crevice, galvanic, CUI, and erosion-corrosion."
			},
			{
				id: "cc-cr",
				titleAr: "حساب معدل التآكل بوحدات mpy وmm/yr",
				titleEn: "Corrosion Rate (mpy / mm/yr)",
				priority: "core",
				summaryAr: "1 mm/yr ≈ 39.37 mpy؛ ضروري لمقارنة تقارير API وAMPP.",
				summaryEn: "Convert seamlessly between mm/yr and mpy for coating/integrity design."
			},
			{
				id: "cc-galv",
				titleAr: "السلسلة الجلفانية",
				titleEn: "Galvanic Series & Anode Selection",
				priority: "core",
				summaryAr: "يتآكل المعدن الأنوديك (مثل الزنك أو المغنيسيوم) لحماية الفولاذ الكاثودي.",
				summaryEn: "Active metals (Zn, Al, Mg) sacrifice themselves to protect steel cathodes."
			},
			{
				id: "cc-cp",
				titleAr: "الحماية الكاثودية (ICCP & Sacrificial)",
				titleEn: "Cathodic Protection Fundamentals",
				priority: "core",
				summaryAr: "حماية خطوط الأنابيب والخزانات إما بأنودات مضحية أو تيار مفروض.",
				summaryEn: "Galvanic anodes vs. impressed current cathodic protection (ICCP)."
			},
			{
				id: "cc-prep",
				titleAr: "تجهيز السطح (SSPC / ISO 8501)",
				titleEn: "Surface Preparation Grades",
				priority: "core",
				summaryAr: "مقارنة درجات Sa 2.5 (Near-White) وSa 3 (White Metal) وSt 2/3.",
				summaryEn: "Visual blast cleanliness grades Sa 2, Sa 2.5, Sa 3, and hand-tool St grades."
			},
			{
				id: "cc-blast",
				titleAr: "القذف الكاشط (Abrasive Blasting)",
				titleEn: "Abrasive Blasting Controls",
				priority: "applied",
				summaryAr: "اختبار خلو الهواء المضغوط من الزيت والماء (Blotter Test) وجفاف المادة الكاشطة.",
				summaryEn: "Run blotter oil/water checks and verify clean, sharp angular grit."
			},
			{
				id: "cc-prof",
				titleAr: "قياس خشونة السطح (Surface Profile)",
				titleEn: "Anchor Profile Measurement",
				priority: "applied",
				summaryAr: "باستخدام شريط Replica Tape (Testex) أو مقياس إبرة؛ عادة 50–75 µm للإيبوكسي.",
				summaryEn: "Measure peak-to-valley anchor profile using replica tape or stylus gauge."
			},
			{
				id: "cc-salt",
				titleAr: "اختبار الأملاح الذائبة (Bresle Test)",
				titleEn: "Soluble Salt Contamination Testing",
				priority: "applied",
				summaryAr: "قياس كلوريدات السطح قبل الطلاء لمنع التقرح الأسموزي (Osmotic Blistering).",
				summaryEn: "Bresle patch quantifies soluble chlorides to prevent premature blistering."
			},
			{
				id: "cc-env",
				titleAr: "الشروط البيئية ونقطة الندى",
				titleEn: "Ambient Conditions & Dew-Point Margin",
				priority: "core",
				summaryAr: "يجب أن تفوق حرارة السطح نقطة الندى بـ ≥3°C والرطوبة النسبية عادة ≤85%.",
				summaryEn: "Maintain steel surface ≥3°C above dew point and RH typically ≤85%."
			},
			{
				id: "cc-comp",
				titleAr: "توافق الطلاءات (Coating Compatibility)",
				titleEn: "Coating System Compatibility",
				priority: "applied",
				summaryAr: "تجنب تطبيق طبقة علوية قاسية فوق أساس لين أو تجاوز زمن إعادة الطلاء (Recoat Window).",
				summaryEn: "Honor recoat windows and intercoat adhesion chemistry."
			},
			{
				id: "cc-adh",
				titleAr: "اختبار الالتصاق (Pull-Off & Cross-Hatch)",
				titleEn: "Adhesion Testing (ASTM D4541 / D3359)",
				priority: "applied",
				summaryAr: "تمييز نمط الفشل (Cohesive داخل الطلاء vs. Adhesive عند السطح).",
				summaryEn: "Quantify pull-off MPa and classify cohesive vs. adhesive failure modes."
			},
			{
				id: "cc-dft",
				titleAr: "التحليل الإحصائي لسمك الفيلم (SSPC-PA 2)",
				titleEn: "DFT Statistical Analysis (SSPC-PA 2)",
				priority: "core",
				summaryAr: "أخذ 5 قراءات متفرقة وتقييم كل بقعة (80–120% عادة حسب المستوى المختار).",
				summaryEn: "Verify spot/area averages against specified tolerance levels."
			},
			{
				id: "cc-fail",
				titleAr: "تحليل أسباب فشل الطلاء",
				titleEn: "Paint Failure Diagnostics",
				priority: "applied",
				summaryAr: "تشخيص التقرح، التشقق، الطباشيرية (Chalking)، وRuns/Sags.",
				summaryEn: "Diagnose blistering, mud cracking, chalking, pinhole holidays, and sagging."
			},
			{
				id: "cc-rep",
				titleAr: "تقارير فحص الطلاء",
				titleEn: "Coating Inspection Reports",
				priority: "applied",
				summaryAr: "توثيق أرقام دفعات الطلاء، البيئة كل 4 ساعات، خشونة السطح، وقراءات DFT/Holiday.",
				summaryEn: "Daily log tracking batch numbers, weather, profile, salts, DFT, and holidays."
			},
			{
				id: "cc-trace",
				titleAr: "توثيق الجودة وتتبع المواد (MTR / ITP)",
				titleEn: "QA Documentation & Material Traceability",
				priority: "applied",
				summaryAr: "ربط شهادات MTR ونقاط التوقف (Hold Points) في خطة ITP.",
				summaryEn: "Link MTRs, witness/hold points, and ISO 17025 lab certs."
			}
		],
		equations: [{
			titleAr: "العلاقة بين السمك الرطب (WFT) والجاف (DFT)",
			titleEn: "Wet Film to Dry Film Thickness Relation",
			latex: "DFT = WFT \\times \\frac{\\%VS}{100}",
			assumptionsAr: "لا يشمل التمدد الزائد بالتنر؛ إذا أُضيف تنر بنسبة T% يُقسم %VS على (1 + T/100).",
			assumptionsEn: "Without thinner dilution; adjust volume solids downward when adding thinner.",
			symbols: [
				{
					symbol: "DFT",
					meaningAr: "سمك الفيلم الجاف",
					meaningEn: "Dry film thickness",
					unit: "µm"
				},
				{
					symbol: "WFT",
					meaningAr: "سمك الفيلم الرطب",
					meaningEn: "Wet film thickness",
					unit: "µm"
				},
				{
					symbol: "%VS",
					meaningAr: "نسبة المواد الصلبة بالحجم",
					meaningEn: "Percent volume solids",
					unit: "%"
				}
			]
		}],
		workedExamples: [{
			titleAr: "حساب سمك الفيلم الجاف المتوقع من WFT",
			titleEn: "WFT-to-DFT Calculation",
			problemAr: "طلاء بنسبة مواد صلبة حجمية 64% طُبّق بسمك رطب WFT = 250 µm. احسب DFT.",
			problemEn: "A 64% volume-solids epoxy is applied at 250 µm WFT. Find expected DFT.",
			stepsAr: ["DFT = 250 × (64 / 100) = 160 µm."],
			stepsEn: ["DFT = 250 × 0.64 = 160 µm."],
			resultAr: "DFT = 160 µm.",
			resultEn: "DFT = 160 µm."
		}],
		practiceProblems: [
			{
				level: "basic",
				promptAr: "درجة حرارة نقطة الندى 18°C، فما أقل درجة حرارة مقبولة لسطح الفولاذ؟",
				promptEn: "If dew point is 18°C, what is the minimum acceptable steel temperature?",
				hintAr: "أضف +3°C.",
				hintEn: "Add 3°C margin.",
				solutionAr: "21°C على الأقل.",
				solutionEn: "≥21°C."
			},
			{
				level: "intermediate",
				promptAr: "إذا كان المطلوب DFT = 180 µm ونسبة المواد الصلبة 60%، كم WFT المطلوب؟",
				promptEn: "Required DFT is 180 µm at 60% VS. Compute target WFT.",
				hintAr: "WFT = DFT / 0.60.",
				hintEn: "Invert WFT formula.",
				solutionAr: "WFT = 300 µm.",
				solutionEn: "300 µm."
			},
			{
				level: "advanced",
				promptAr: "كيف تميّز الفشل التماسكي (Cohesive) عن الفشل اللاصق (Adhesive) في اختبار السحب؟",
				promptEn: "Differentiate cohesive vs. adhesive failure in pull-off testing.",
				hintAr: "انظر لظهر الـ Dolly.",
				hintEn: "Inspect the dolly face.",
				solutionAr: "Cohesive يترك طلاءً على كل من السطح والـ Dolly (انفصال داخل الطبقة)؛ Adhesive ينفصل نظيفاً عن السطح أو بين طبقتين.",
				solutionEn: "Cohesive splits within one coat; adhesive separates cleanly at an interface."
			}
		],
		labProtocol: {
			titleAr: "تجربة معملية: دورة فحص طلاء كاملة (نقطة ندى + خشونة + DFT + Holiday)",
			titleEn: "Lab Protocol: Complete Coating QA/QC Inspection Cycle",
			objectiveAr: "تطبيق نقاط التحقق الإلزامية قبل وأثناء وبعد الطلاء.",
			objectiveEn: "Execute pre-blast, environmental, DFT statistical, and holiday tests.",
			equipmentAr: [
				"مقياس رطوبة/نقطة ندى",
				"شريط Testex",
				"مشط WFT ومقياس DFT مغناطيسي",
				"جهاز Holiday Detector"
			],
			equipmentEn: [
				"Hygrometer/dew-point meter",
				"Testex replica tape",
				"WFT comb & magnetic DFT gauge",
				"Low/high-voltage holiday detector"
			],
			stepsAr: [
				"تحقق من هامش نقطة الندى ≥3°C.",
				"قِس خشونة السطح بعد القذف الكاشط.",
				"احسب 5 قراءات DFT وتحقق من المتوسط.",
				"مرر Holiday Detector على كامل السطح المغلف."
			],
			stepsEn: [
				"Confirm ≥3°C dew-point spread.",
				"Verify blast anchor profile.",
				"Record 5-spot DFT average.",
				"Scan coated surface for pinholes with calibrated holiday detector."
			],
			interpretationAr: "لا تُغلق نقطة التوقف (Hold Point) عند فشل الأملاح أو وجود Holidays.",
			interpretationEn: "Do not release hold points if soluble salts or pinholes exceed limits.",
			acceptanceNoteAr: "اختر جهد Holiday وفق NACE SP0188 لتفادي إحداث ثقوب في الطلاء السليم.",
			acceptanceNoteEn: "Set holiday voltage strictly per NACE SP0188 to avoid burning sound coatings."
		},
		standardsScope: [{
			code: "SSPC-PA 2 / ISO 8501",
			scopeAr: "قياس DFT الإحصائي وتصنيف نظافة السطح.",
			scopeEn: "DFT tolerance verification and surface cleanliness.",
			editionNoteAr: "راجع أحدث إصدار AMPP/ISO.",
			editionNoteEn: "Check current AMPP/ISO edition."
		}, {
			code: "ASTM D4541 / NACE SP0188",
			scopeAr: "اختبار الالتصاق وفحص الثقوب الكهربائية.",
			scopeEn: "Pull-off adhesion and holiday detection.",
			editionNoteAr: "تحقق من نوع الجهاز والجهد.",
			editionNoteEn: "Match voltage to coating thickness."
		}],
		references: [{
			title: "AMPP / NACE Coating Inspector Program Reference",
			authorOrBody: "AMPP",
			relevanceAr: "الدليل التطبيقي العالمي لفحص الطلاء.",
			relevanceEn: "Industry-standard coating QA/QC guide."
		}, {
			title: "Practical Non-Destructive Testing",
			authorOrBody: "Baldev Raj et al.",
			relevanceAr: "ربط فحوصات الجودة بسلامة الأصول.",
			relevanceEn: "Quality-control integration."
		}],
		glossary: [{
			termEn: "Dew Point",
			termAr: "نقطة الندى",
			definitionAr: "درجة الحرارة التي يبدأ عندها بخار الماء بالتكثف على سطح المعدن.",
			definitionEn: "Temperature at which ambient moisture condenses on a surface."
		}, {
			termEn: "Holiday (Pinhole)",
			termAr: "ثقب مجهري في الطلاء",
			definitionAr: "انقطاع أو فجوة دقيقة في طبقة الطلاء تكشف المعدن للتآكل.",
			definitionEn: "Discontinuity/pinhole in protective coating exposing substrate."
		}],
		capstoneProject: {
			titleAr: "مشروع تطبيقي: خطة ITP كاملة لطلاء خزان وقود خارجي",
			titleEn: "Capstone: Full Coating ITP for an External Storage Tank",
			briefAr: "صمم خطة جودة تحدد Hold Points ونقاط المراقبة البيئية واختبارات الأملاح وDFT وHoliday.",
			briefEn: "Define hold/witness points, salt limits, recoat windows, DFT stats, and holiday test plan.",
			deliverablesAr: [
				"جدول ITP موثق",
				"حساب WFT/DFT للنظام ثلاثي الطبقات",
				"نموذج تقرير يومي"
			],
			deliverablesEn: [
				"Signed-format ITP",
				"3-coat WFT/DFT worksheet",
				"Daily inspection log"
			]
		},
		examQuestions: [
			{
				type: "mcq",
				promptAr: "تحدث مشكلة التقرح الأسموزي غالباً بسبب:",
				promptEn: "Osmotic blistering under coatings is primarily triggered by:",
				optionsAr: [
					"وجود أملاح ذائبة على السطح",
					"زيادة سمك اللوح الفولاذي",
					"لون الطلاء الداكن",
					"استخدام مسبار UT"
				],
				optionsEn: [
					"Soluble salt contamination",
					"Thick steel plate",
					"Dark pigment",
					"UT probe use"
				],
				correctIndex: 0,
				answerAr: "الأملاح الذائبة المحبوسة تحت الفيلم تسحب الرطوبة بالتناضح.",
				answerEn: "Trapped soluble salts draw water across the film."
			},
			{
				type: "numeric",
				promptAr: "إذا كان WFT = 200 µm ونسبة المواد الصلبة 75%، احسب DFT.",
				promptEn: "Find DFT for WFT = 200 µm and 75% volume solids.",
				answerAr: "200 × 0.75 = 150 µm.",
				answerEn: "150 µm."
			},
			{
				type: "essay",
				promptAr: "لماذا يُشترط بقاء حرارة السطح ≥3°C فوق نقطة الندى؟",
				promptEn: "Why maintain surface temperature ≥3°C above dew point?",
				answerAr: "لمنع تكثف طبقة رطوبة غير مرئية تسبب ضعف الالتصاق وبدء صدأ سريع تحت الطلاء.",
				answerEn: "To prevent invisible condensation film that spoils adhesion and initiates flash rust."
			}
		],
		technicalReviewNoteAr: "راجع نشرة البيانات الفنية للشركة المصنّعة للطلاء (TDS) قبل تثبيت نسب الخلط وأزمنة الجفاف.",
		technicalReviewNoteEn: "Always follow the coating manufacturer TDS for mixing, induction, and recoat intervals."
	}
};
//#endregion
//#region src/data/academicEnrichment/index.ts
var ACADEMIC_BOOK_ENRICHMENTS = {
	...CORE_METHOD_ENRICHMENTS,
	...ADVANCED_METHOD_ENRICHMENTS,
	...SUPPORTING_DISCIPLINE_ENRICHMENTS
};
var UNIVERSITY_CORE_REFERENCES = [
	{
		title: "ASM Handbook, Vol. 17: Nondestructive Evaluation and Quality Control",
		authorOrBody: "ASM International",
		relevanceAr: "المرجع الهندسي الأساسي لتقييم العيوب ومقارنة طرق الفحص.",
		relevanceEn: "Primary engineering reference for NDE methods and defect evaluation."
	},
	{
		title: "ASNT Nondestructive Testing Handbook (3rd / 4th Edition Series)",
		authorOrBody: "American Society for Nondestructive Testing",
		relevanceAr: "التوسع النظري والتطبيقي المتخصص لكل طريقة فحص.",
		relevanceEn: "Dedicated authoritative volumes across UT, RT, PT, MT, ET, VT, AE, and LT."
	},
	{
		title: "Handbook of Nondestructive Evaluation",
		authorOrBody: "Charles J. Hellier",
		relevanceAr: "ربط الأسس النظرية بالمسائل الحسابية والتطبيق الصناعي.",
		relevanceEn: "Core theoretical fundamentals linked with practical industrial applications."
	},
	{
		title: "Practical Non-Destructive Testing",
		authorOrBody: "Baldev Raj, T. Jayakumar, M. Thavasimuthu",
		relevanceAr: "التطبيقات الصناعية وتفسير الإشارات والاختبارات المعملية.",
		relevanceEn: "Industrial procedures, signal interpretation, and laboratory exercises."
	},
	{
		title: "Non-Destructive Testing Techniques",
		authorOrBody: "Ravi Prakash",
		relevanceAr: "شرح أكاديمي مبسط وواضح لمبادئ الفحص المختلفة.",
		relevanceEn: "Accessible academic explanation of core NDT techniques."
	},
	{
		title: "Introduction to Nondestructive Testing",
		authorOrBody: "Paul E. Mix",
		relevanceAr: "الأساسيات الهندسية وتجهيز المواصفات واختيار الطرق.",
		relevanceEn: "Engineering foundations and method selection criteria."
	},
	{
		title: "Handbook of Advanced Nondestructive Evaluation",
		authorOrBody: "N. Ida & N. Meyendorf (Eds.)",
		relevanceAr: "التقنيات المتقدمة: PAUT، TOFD، DR/CT، FMC/TFM.",
		relevanceEn: "Advanced imaging, digital radiography, CT, and phased-array methods."
	},
	{
		title: "NPTEL Non-Destructive Testing Curriculum",
		authorOrBody: "IIT Madras (Open Academic Benchmark)",
		relevanceAr: "مرجع جامعي لمواءمة تسلسل المحاضرات والمعايرة وتحليل النتائج.",
		relevanceEn: "University benchmark syllabus covering VT, PT, MT, ET, UT, AE, and RT."
	},
	{
		title: "M.Tech. Non-Destructive Testing Syllabus",
		authorOrBody: "NIT Trichy (Academic Benchmark)",
		relevanceAr: "مقارنة مرجعية للتخصصات المتقدمة ومراجع الدراسات العليا.",
		relevanceEn: "Postgraduate NDT curriculum structure and reference benchmark."
	}
];
var ACADEMIC_AUDIT_STATS = (() => {
	const all = Object.values(ACADEMIC_BOOK_ENRICHMENTS);
	return {
		booksCovered: all.length,
		totalDeepTopics: all.reduce((sum, b) => sum + b.deepTopics.length, 0),
		totalWorkedExamples: all.reduce((sum, b) => sum + b.workedExamples.length, 0),
		totalPracticeProblems: all.reduce((sum, b) => sum + b.practiceProblems.length, 0),
		totalGlossaryTerms: all.reduce((sum, b) => sum + b.glossary.length, 0),
		totalExamQuestions: all.reduce((sum, b) => sum + b.examQuestions.length, 0),
		totalTargetHours: all.reduce((sum, b) => sum + b.targetStudyHours, 0)
	};
})();
//#endregion
//#region src/components/FormulaDisplay.tsx
function readGroup(source, start) {
	if (source[start] !== "{") return [source[start] || "", start + 1];
	let depth = 1;
	let i = start + 1;
	for (; i < source.length && depth > 0; i++) if (source[i] === "{") depth++;
	else if (source[i] === "}") depth--;
	return [source.slice(start + 1, i - 1), i];
}
function renderLatex(source, keyPrefix = "m") {
	const out = [];
	let text = "";
	const flush = () => {
		if (text) {
			out.push(text);
			text = "";
		}
	};
	const greek = {
		lambda: "λ",
		theta: "θ",
		gamma: "γ",
		mu: "μ",
		sigma: "σ",
		phi: "ϕ",
		Phi: "Φ",
		Delta: "Δ",
		pi: "π",
		rho: "ρ",
		omega: "ω",
		Omega: "Ω",
		alpha: "α",
		beta: "β",
		epsilon: "ε",
		tau: "τ"
	};
	for (let i = 0; i < source.length;) {
		if (source[i] === "\\") {
			const match = source.slice(i + 1).match(/^[A-Za-z]+/);
			if (!match) {
				text += source[i + 1] || "";
				i += 2;
				continue;
			}
			const command = match[0];
			i += command.length + 1;
			if (command === "frac") {
				flush();
				const [numerator, afterNumerator] = readGroup(source, i);
				i = afterNumerator;
				const [denominator, afterDenominator] = readGroup(source, i);
				i = afterDenominator;
				out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "insco-math-frac",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: renderLatex(numerator, keyPrefix + "n" + i) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: renderLatex(denominator, keyPrefix + "d" + i) })]
				}, keyPrefix + i));
			} else if (command === "sqrt") {
				flush();
				const [inside, end] = readGroup(source, i);
				i = end;
				out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "insco-math-root",
					children: ["√", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: renderLatex(inside, keyPrefix + "r" + i) })]
				}, keyPrefix + i));
			} else if (command === "text" || command === "mathrm") {
				const [inside, end] = readGroup(source, i);
				i = end;
				text += inside;
			} else if (command === "quad" || command === "qquad") {
				flush();
				out.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "insco-math-space",
					children: command === "quad" ? "　" : "　　"
				}, keyPrefix + i));
			} else if (command === "cdot") text += " · ";
			else if (command === "times") text += " × ";
			else if (command === "le" || command === "leq") text += " ≤ ";
			else if (command === "ge" || command === "geq") text += " ≥ ";
			else if (command === "neq") text += " ≠ ";
			else if (command === "pm") text += " ± ";
			else if (command === "sin" || command === "cos" || command === "log" || command === "min" || command === "max") text += command;
			else if (greek[command]) text += greek[command];
			else if (command === "left" || command === "right" || command === "displaystyle" || command === "mathrm") {} else text += command;
			continue;
		}
		if (source[i] === "^" || source[i] === "_") {
			flush();
			const type = source[i++];
			let value = "";
			if (source[i] === "{") [value, i] = readGroup(source, i);
			else value = source[i++] || "";
			out.push(type === "^" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sup", { children: renderLatex(value, keyPrefix + "s" + i) }, keyPrefix + i) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("sub", { children: renderLatex(value, keyPrefix + "b" + i) }, keyPrefix + i));
			continue;
		}
		if (source[i] === "{" || source[i] === "}") {
			i++;
			continue;
		}
		if (source[i] === "&") {
			text += " ";
			i++;
			continue;
		}
		text += source[i++];
	}
	flush();
	return out;
}
var FormulaDisplay = ({ latex, className = "" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: `insco-math-display ${className}`,
	dir: "ltr",
	"aria-label": latex,
	children: renderLatex(latex)
});
//#endregion
//#region src/components/academy/AcademicCompanionPanel.tsx
var ACADEMIC_PROGRESS_KEY = "insco_academic_progress_v1";
var EMPTY_BOOK_PROGRESS = {
	solvedProblems: [],
	examSelections: {},
	openExamDone: []
};
function readAllAcademicProgress() {
	try {
		const raw = localStorage.getItem(ACADEMIC_PROGRESS_KEY);
		if (!raw) return {};
		const parsed = JSON.parse(raw);
		return parsed && typeof parsed === "object" ? parsed : {};
	} catch {
		return {};
	}
}
function readBookAcademicProgress(bookId) {
	const entry = readAllAcademicProgress()[bookId];
	if (!entry) return {
		solvedProblems: [],
		examSelections: {},
		openExamDone: []
	};
	return {
		solvedProblems: Array.isArray(entry.solvedProblems) ? entry.solvedProblems : [],
		examSelections: entry.examSelections && typeof entry.examSelections === "object" ? entry.examSelections : {},
		openExamDone: Array.isArray(entry.openExamDone) ? entry.openExamDone : []
	};
}
function writeBookAcademicProgress(bookId, progress) {
	try {
		const all = readAllAcademicProgress();
		all[bookId] = progress;
		localStorage.setItem(ACADEMIC_PROGRESS_KEY, JSON.stringify(all));
	} catch {}
}
function computeBookCompletionPct(enrichment, progress) {
	const totalTasks = enrichment.practiceProblems.length + enrichment.examQuestions.length;
	if (totalTasks === 0) return 0;
	const solvedSet = new Set(progress.solvedProblems);
	const doneOpenSet = new Set(progress.openExamDone);
	let completed = solvedSet.size;
	enrichment.examQuestions.forEach((q, idx) => {
		if (q.type === "mcq") {
			if (progress.examSelections[idx] !== void 0) completed += 1;
		} else if (doneOpenSet.has(idx)) completed += 1;
	});
	return Math.min(100, Math.round(completed / totalTasks * 100));
}
var AcademicAuditShelfBanner = ({ language, onOpenBookSyllabus }) => {
	const isAr = language === "ar";
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const [tierFilter, setTierFilter] = (0, import_react.useState)("all");
	const booksByTier = (0, import_react.useMemo)(() => {
		const entries = NDT_TEXTBOOK_MANIFEST.map((meta) => ({
			meta,
			enrichment: ACADEMIC_BOOK_ENRICHMENTS[meta.id]
		})).filter((item) => Boolean(item.enrichment));
		if (tierFilter === "all") return entries;
		return entries.filter((item) => item.enrichment.priorityTier === tierFilter);
	}, [tierFilter]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		"data-testid": "academic-audit-shelf-banner",
		dir: isAr ? "rtl" : "ltr",
		className: "rounded-3xl border border-amber-500/30 bg-[#0b1026] overflow-hidden shadow-xl",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-1.5 max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs font-bold text-amber-300",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "برنامج التطوير الأكاديمي الجامعي للمكتبة (13 مرجعاً)" : "University-Grade Academic Curriculum Expansion (13 Volumes)" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm text-slate-300 leading-relaxed",
					children: isAr ? `أُضيف ملحق جامعي متكامل لكل كتاب يغطي ${ACADEMIC_AUDIT_STATS.totalDeepTopics} موضوعاً علمياً متقدماً، ${ACADEMIC_AUDIT_STATS.totalWorkedExamples} مثالاً محلولاً، ${ACADEMIC_AUDIT_STATS.totalPracticeProblems} مسألة تدريبية، معامل وتجارب، مشاريع تخرج، وبنك أسئلة بإجمالي ${ACADEMIC_AUDIT_STATS.totalTargetHours} ساعة دراسية مستهدفة.` : `Every volume now includes a university companion covering ${ACADEMIC_AUDIT_STATS.totalDeepTopics} deep topics, ${ACADEMIC_AUDIT_STATS.totalWorkedExamples} worked numerical examples, ${ACADEMIC_AUDIT_STATS.totalPracticeProblems} graded problems, lab protocols, capstones, and exam banks (${ACADEMIC_AUDIT_STATS.totalTargetHours} target study hours).`
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"data-testid": "academic-audit-toggle-btn",
				onClick: () => setExpanded((prev) => !prev),
				className: "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black transition cursor-pointer shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, { className: "w-4 h-4" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: expanded ? isAr ? "إخفاء خطة التطوير والمراجع" : "Hide Roadmap & References" : isAr ? "استعراض مصفوفة التطوير والمراجع" : "View Audit Matrix & References" }),
					expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "w-4 h-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "w-4 h-4" })
				]
			})]
		}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			"data-testid": "academic-audit-expanded-panel",
			className: "border-t border-white/10 p-5 sm:p-6 space-y-6 bg-[#070b1d]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid grid-cols-2 md:grid-cols-4 gap-3",
					children: [
						{
							labelAr: "المراجع المغطاة",
							labelEn: "Volumes Covered",
							value: `${ACADEMIC_AUDIT_STATS.booksCovered} / 13`
						},
						{
							labelAr: "الموضوعات العلمية المضافة",
							labelEn: "Deep Topics Added",
							value: ACADEMIC_AUDIT_STATS.totalDeepTopics
						},
						{
							labelAr: "أمثلة محلولة + مسائل",
							labelEn: "Examples & Problems",
							value: ACADEMIC_AUDIT_STATS.totalWorkedExamples + ACADEMIC_AUDIT_STATS.totalPracticeProblems
						},
						{
							labelAr: "المصطلحات وبنك الأسئلة",
							labelEn: "Glossary & Exam Items",
							value: ACADEMIC_AUDIT_STATS.totalGlossaryTerms + ACADEMIC_AUDIT_STATS.totalExamQuestions
						}
					].map((stat, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-[#1f295c] bg-[#0d1230] p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-[11px] text-slate-400",
							children: isAr ? stat.labelAr : stat.labelEn
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-lg font-black text-amber-300 font-mono mt-0.5",
							children: stat.value
						})]
					}, idx))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-black text-white",
							children: isAr ? "أولويات تطوير الكتب (P1 – P3)" : "Textbook Development Priorities (P1 – P3)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: [
								{
									id: "all",
									ar: "الكل (13)",
									en: "All (13)"
								},
								{
									id: 1,
									ar: "الأولوية 1: الطرق الأساسية",
									en: "Priority 1: Core Methods"
								},
								{
									id: 2,
									ar: "الأولوية 2: متقدم ومواد ولحام",
									en: "Priority 2: Advanced & API"
								},
								{
									id: 3,
									ar: "الأولوية 3: الجودة والطلاء",
									en: "Priority 3: QA/QC & Coating"
								}
							].map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setTierFilter(opt.id),
								className: `px-3 py-1 rounded-lg border text-[11px] font-bold transition cursor-pointer ${tierFilter === opt.id ? "bg-amber-500 text-slate-950 border-amber-400" : "bg-[#0e1435] border-[#25306b] text-slate-300 hover:border-amber-400/60"}`,
								children: isAr ? opt.ar : opt.en
							}, String(opt.id)))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "overflow-x-auto rounded-2xl border border-[#1f295c]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-xs text-start",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "bg-[#0e1435] text-slate-300 border-b border-[#1f295c]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3 text-start font-bold",
										children: isAr ? "المرجع" : "Volume"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3 text-start font-bold",
										children: isAr ? "الأولوية" : "Priority"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3 text-start font-bold",
										children: isAr ? "الحجم الحالي / المستهدف" : "Current / Target Hrs"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3 text-start font-bold",
										children: isAr ? "الموضوعات المضافة" : "Topics Added"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3 text-start font-bold",
										children: isAr ? "الإنجاز" : "Progress"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3 text-start font-bold",
										children: isAr ? "فتح الملحق" : "Action"
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
								className: "divide-y divide-[#1a224d]",
								children: booksByTier.map(({ meta, enrichment }) => {
									const pct = computeBookCompletionPct(enrichment, readBookAcademicProgress(meta.id));
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
										className: "hover:bg-[#101638] transition",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "p-3",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "font-bold text-white",
													children: isAr ? meta.titleAr : meta.titleEn
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
													className: "text-[11px] text-slate-400",
													children: isAr ? enrichment.auditGapLabelAr : enrichment.auditGapLabelEn
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-mono font-bold",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: enrichment.priorityTier === 1 ? "text-rose-300" : enrichment.priorityTier === 2 ? "text-amber-300" : "text-sky-300",
													children: ["P", enrichment.priorityTier]
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "p-3 font-mono text-slate-300",
												children: [
													meta.totalPages,
													"p · ",
													meta.estimatedHours,
													"h → ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: "text-emerald-300 font-bold",
														children: [enrichment.targetStudyHours, "h"]
													})
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3 font-mono text-slate-200",
												children: enrichment.deepTopics.length
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
												className: "p-3 font-mono font-bold text-emerald-300 tabular-nums",
												children: [pct, "%"]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
												className: "p-3",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => onOpenBookSyllabus(meta.id),
													className: "px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500 hover:text-slate-950 border border-amber-400/40 text-amber-300 font-bold transition cursor-pointer whitespace-nowrap",
													children: isAr ? "فتح المنهج الجامعي" : "Open Syllabus"
												})
											})
										]
									}, meta.id);
								})
							})]
						})
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid lg:grid-cols-2 gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-[#1f295c] bg-[#0b102a] p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm font-black text-white",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookMarked, { className: "w-4 h-4 text-sky-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "المراجع الجامعية القياسية الموصى بها" : "Recommended University Core References" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-xs",
							children: UNIVERSITY_CORE_REFERENCES.map((ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "border-b border-white/5 pb-2 last:border-b-0 last:pb-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-bold text-slate-100",
										children: ref.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-amber-300/90",
										children: ref.authorOrBody
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-[11px] text-slate-400 mt-0.5",
										children: isAr ? ref.relevanceAr : ref.relevanceEn
									})
								]
							}, ref.title))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-amber-500/30 bg-amber-500/5 p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-sm font-black text-amber-200",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-4 h-4 text-amber-400" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "ضوابط المراجعة العلمية قبل الاعتماد الميداني" : "Scientific Verification Checklist" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-xs text-slate-200 leading-relaxed",
							children: (isAr ? [
								"التحقق من كل معادلة ووحدة وافتراض هندسي (الوسط، السماكة، التردد).",
								"مراجعة أرقام وإصدارات الأكواد (ASME / API / AWS / ISO) قبل أي قرار قبول.",
								"تجنب العبارات المطلقة حول قدرة أي طريقة فحص على اكتشاف كل العيوب.",
								"توضيح أن المراجع التعليمية لا تُغني عن مواصفة المشروع أو مراجعة Level III المختص."
							] : [
								"Verify every equation, unit, and physical assumption (medium, thickness, frequency).",
								"Check exact code edition numbers (ASME / API / AWS / ISO) before acceptance calls.",
								"Avoid absolute claims about any method detecting 100% of discontinuities.",
								"Treat educational editions as study aids—never substitutes for project specs or Level III review."
							]).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
							}, idx))
						})]
					})]
				})
			]
		})]
	});
};
var AcademicCompanionPanel = ({ bookId, bookTitle, language, paperTheme }) => {
	const isAr = language === "ar";
	const data = ACADEMIC_BOOK_ENRICHMENTS[bookId];
	const [activeTab, setActiveTab] = (0, import_react.useState)("syllabus");
	const [topicFilter, setTopicFilter] = (0, import_react.useState)("all");
	const [revealedHints, setRevealedHints] = (0, import_react.useState)({});
	const [revealedSolutions, setRevealedSolutions] = (0, import_react.useState)({});
	const [glossaryQuery, setGlossaryQuery] = (0, import_react.useState)("");
	const [progress, setProgress] = (0, import_react.useState)(() => readBookAcademicProgress(bookId));
	const updateProgress = (updater) => {
		setProgress((prev) => {
			const next = updater(prev);
			writeBookAcademicProgress(bookId, next);
			return next;
		});
	};
	import_react.useEffect(() => {
		setProgress(readBookAcademicProgress(bookId));
		setRevealedHints({});
		setRevealedSolutions({});
	}, [bookId]);
	const examSelections = progress.examSelections;
	const filteredGlossary = (0, import_react.useMemo)(() => {
		if (!data) return [];
		const q = glossaryQuery.trim().toLowerCase();
		if (!q) return data.glossary;
		return data.glossary.filter((item) => item.termEn.toLowerCase().includes(q) || item.termAr.toLowerCase().includes(q) || item.definitionAr.toLowerCase().includes(q) || item.definitionEn.toLowerCase().includes(q));
	}, [data, glossaryQuery]);
	if (!data) return null;
	const isLight = paperTheme === "parchment" || paperTheme === "studio-white";
	const cardCls = isLight ? "bg-white/90 border-slate-300 text-slate-900" : "bg-[#0b1029] border-[#212b63] text-slate-100";
	const mutedCls = isLight ? "text-slate-600" : "text-slate-400";
	const subCardCls = isLight ? "bg-slate-50 border-slate-200 text-slate-800" : "bg-[#0f1536] border-[#232f6d] text-slate-200";
	const filteredTopics = topicFilter === "all" ? data.deepTopics : data.deepTopics.filter((t) => t.priority === topicFilter);
	const tabs = [
		{
			id: "syllabus",
			labelAr: `الأهداف والموضوعات (${data.deepTopics.length})`,
			labelEn: `Syllabus (${data.deepTopics.length})`,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "w-3.5 h-3.5" })
		},
		{
			id: "math",
			labelAr: `المعادلات والأمثلة (${data.workedExamples.length})`,
			labelEn: `Math & Examples (${data.workedExamples.length})`,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calculator, { className: "w-3.5 h-3.5" })
		},
		{
			id: "problems",
			labelAr: `المسائل (${data.practiceProblems.length})`,
			labelEn: `Problems (${data.practiceProblems.length})`,
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ClipboardList, { className: "w-3.5 h-3.5" })
		},
		{
			id: "lab",
			labelAr: "المعمل والمشروع",
			labelEn: "Lab & Capstone",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "w-3.5 h-3.5" })
		},
		{
			id: "standards",
			labelAr: "المعايير والمراجع",
			labelEn: "Standards & Refs",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-3.5 h-3.5" })
		},
		{
			id: "glossary",
			labelAr: "القاموس والاختبار",
			labelEn: "Glossary & Exam",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleQuestionMark, { className: "w-3.5 h-3.5" })
		}
	];
	const completionPct = computeBookCompletionPct(data, progress);
	const mcqQuestions = data.examQuestions.map((q, idx) => ({
		q,
		idx
	})).filter(({ q }) => q.type === "mcq");
	const mcqAnswered = mcqQuestions.filter(({ idx }) => examSelections[idx] !== void 0).length;
	const mcqCorrect = mcqQuestions.filter(({ q, idx }) => examSelections[idx] === q.correctIndex).length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-testid": `academic-companion-${bookId}`,
		dir: isAr ? "rtl" : "ltr",
		className: `rounded-3xl border p-5 sm:p-7 space-y-6 shadow-xl ${cardCls}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-current/10 pb-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-2 text-xs font-bold text-amber-500",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-4 h-4" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "الملحق الأكاديمي الجامعي المتكامل" : "Integrated University Companion" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									children: "·"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "font-mono",
									children: [
										"P",
										data.priorityTier,
										" · ~",
										data.targetStudyHours,
										"h"
									]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xl sm:text-2xl font-black",
							children: bookTitle
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs ${mutedCls}`,
							children: isAr ? data.auditGapLabelAr : data.auditGapLabelEn
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"data-testid": "academic-progress-summary",
					className: `rounded-2xl border px-4 py-3 flex flex-wrap items-center gap-4 text-xs shrink-0 ${subCardCls}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `block text-[10px] ${mutedCls}`,
							children: isAr ? "المسائل المحلولة" : "Problems Solved"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono font-black text-emerald-500",
							children: [
								progress.solvedProblems.length,
								" / ",
								data.practiceProblems.length
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `block text-[10px] ${mutedCls}`,
							children: isAr ? "درجة الاختبار (MCQ)" : "MCQ Score"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono font-black text-sky-500",
							children: [
								mcqCorrect,
								" / ",
								mcqQuestions.length,
								mcqAnswered > 0 ? ` (${Math.round(mcqCorrect / mcqAnswered * 100)}%)` : ""
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `block text-[10px] ${mutedCls}`,
							children: isAr ? "التقدم الكلي" : "Completion"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "font-mono font-black text-amber-500 tabular-nums",
							children: [completionPct, "%"]
						})] }),
						(progress.solvedProblems.length > 0 || mcqAnswered > 0 || progress.openExamDone.length > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-testid": "academic-reset-progress",
							onClick: () => updateProgress(() => ({ ...EMPTY_BOOK_PROGRESS })),
							className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-current/20 text-[11px] font-bold hover:border-rose-500 hover:text-rose-500 cursor-pointer transition",
							title: isAr ? "إعادة ضبط التقدم لهذا الكتاب" : "Reset progress for this volume",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "إعادة ضبط" : "Reset" })]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: tabs.map((tab) => {
					const active = activeTab === tab.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"data-testid": `academic-tab-${tab.id}`,
						onClick: () => setActiveTab(tab.id),
						className: `inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition cursor-pointer ${active ? "bg-amber-500 text-slate-950 border-amber-400" : isLight ? "bg-slate-100 border-slate-300 text-slate-700 hover:border-amber-500" : "bg-[#101638] border-[#25306b] text-slate-300 hover:border-amber-400/60"}`,
						children: [tab.icon, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? tab.labelAr : tab.labelEn })]
					}, tab.id);
				})
			}),
			activeTab === "syllabus" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl border p-4 space-y-2.5 ${subCardCls}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
						className: "text-sm font-black flex items-center gap-2 text-amber-500",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? "أهداف التعلم الأكاديمية للمقرر" : "Course Learning Objectives" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-2 text-xs sm:text-sm leading-relaxed",
						children: (isAr ? data.learningObjectivesAr : data.learningObjectivesEn).map((obj, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-4 h-4 text-emerald-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: obj })]
						}, idx))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-black",
							children: isAr ? "الموضوعات العلمية المضافة لتغطية النواقص" : "Expanded Scientific Topics Closing Curriculum Gaps"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex gap-1.5 text-[11px] font-bold",
							children: [
								"all",
								"core",
								"applied",
								"advanced"
							].map((lvl) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setTopicFilter(lvl),
								className: `px-2.5 py-1 rounded-lg border cursor-pointer ${topicFilter === lvl ? "bg-sky-500 text-slate-950 border-sky-400" : isLight ? "bg-white border-slate-300 text-slate-600" : "bg-[#0e1435] border-[#25306b] text-slate-300"}`,
								children: lvl === "all" ? isAr ? "الكل" : "All" : lvl === "core" ? isAr ? "أساسي" : "Core" : lvl === "applied" ? isAr ? "تطبيقي" : "Applied" : isAr ? "متقدم" : "Advanced"
							}, lvl))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid md:grid-cols-2 gap-3",
						children: filteredTopics.map((topic, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: `rounded-2xl border p-4 space-y-2 ${subCardCls}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h5", {
										className: "text-xs sm:text-sm font-black",
										children: [
											idx + 1,
											". ",
											isAr ? topic.titleAr : topic.titleEn
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-mono uppercase text-amber-500 shrink-0",
										children: topic.priority
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `text-xs leading-relaxed ${mutedCls}`,
									children: isAr ? topic.summaryAr : topic.summaryEn
								}),
								topic.formulaLatex && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pt-2 border-t border-current/10",
									dir: "ltr",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormulaDisplay, { latex: topic.formulaLatex })
								})
							]
						}, topic.id))
					})]
				})]
			}),
			activeTab === "math" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [data.equations.map((eq, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl border p-4 sm:p-5 space-y-3 ${subCardCls}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-black text-amber-500",
							children: isAr ? eq.titleAr : eq.titleEn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							dir: "ltr",
							className: "py-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormulaDisplay, { latex: eq.latex })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `text-xs italic ${mutedCls}`,
							children: isAr ? `الافتراضات: ${eq.assumptionsAr}` : `Assumptions: ${eq.assumptionsEn}`
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-current/10 text-start",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1.5 text-start font-mono",
											children: isAr ? "الرمز" : "Symbol"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1.5 text-start",
											children: isAr ? "المعنى الفيزيائي" : "Meaning"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-1.5 text-start font-mono",
											children: isAr ? "الوحدة" : "Unit"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-current/5",
									children: eq.symbols.map((sym) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1.5 font-mono font-bold text-sky-500",
											children: sym.symbol
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1.5",
											children: isAr ? sym.meaningAr : sym.meaningEn
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-1.5 font-mono",
											children: sym.unit
										})
									] }, sym.symbol))
								})]
							})
						})
					]
				}, idx)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-black",
						children: isAr ? "الأمثلة الرقمية المحلولة خطوة بخطوة" : "Step-by-Step Worked Examples"
					}), data.workedExamples.map((ex, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-2xl border p-4 sm:p-5 space-y-3 ${subCardCls}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h5", {
								className: "text-sm font-black",
								children: isAr ? ex.titleAr : ex.titleEn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs sm:text-sm leading-relaxed",
								children: isAr ? ex.problemAr : ex.problemEn
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
								className: "list-decimal list-inside space-y-1.5 text-xs leading-relaxed",
								children: (isAr ? ex.stepsAr : ex.stepsEn).map((st, sIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: st }, sIdx))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-bold text-emerald-500",
								children: isAr ? ex.resultAr : ex.resultEn
							})
						]
					}, idx))]
				})]
			}),
			activeTab === "problems" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: data.practiceProblems.map((prob, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl border p-4 sm:p-5 space-y-3 ${subCardCls}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-black",
								children: isAr ? `مسألة ${idx + 1}` : `Problem ${idx + 1}`
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] font-mono uppercase text-amber-500",
								children: prob.level
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm leading-relaxed",
							children: isAr ? prob.promptAr : prob.promptEn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setRevealedHints((p) => ({
										...p,
										[idx]: !p[idx]
									})),
									className: "px-3 py-1.5 rounded-lg border border-sky-500/40 text-sky-500 text-xs font-bold cursor-pointer hover:bg-sky-500/10",
									children: revealedHints[idx] ? isAr ? "إخفاء التلميح" : "Hide Hint" : isAr ? "عرض التلميح" : "Show Hint"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"data-testid": `academic-problem-solution-btn-${idx}`,
									onClick: () => setRevealedSolutions((p) => ({
										...p,
										[idx]: !p[idx]
									})),
									className: "px-3 py-1.5 rounded-lg border border-emerald-500/40 text-emerald-500 text-xs font-bold cursor-pointer hover:bg-emerald-500/10",
									children: revealedSolutions[idx] ? isAr ? "إخفاء الحل" : "Hide Solution" : isAr ? "إظهار الحل النموذجي" : "Reveal Solution"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": `academic-problem-complete-btn-${idx}`,
									onClick: () => updateProgress((prev) => ({
										...prev,
										solvedProblems: prev.solvedProblems.includes(idx) ? prev.solvedProblems.filter((i) => i !== idx) : [...prev.solvedProblems, idx]
									})),
									className: `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold cursor-pointer transition ${progress.solvedProblems.includes(idx) ? "bg-emerald-500 text-slate-950 border-emerald-400" : "border-amber-500/40 text-amber-500 hover:bg-amber-500/10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: progress.solvedProblems.includes(idx) ? isAr ? "تم الحل ✓" : "Solved ✓" : isAr ? "تحديد كمُحلولة" : "Mark Solved" })]
								})
							]
						}),
						revealedHints[idx] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-sky-500 border-s-2 border-sky-500 ps-3",
							children: isAr ? prob.hintAr : prob.hintEn
						}),
						revealedSolutions[idx] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs font-semibold",
							children: isAr ? prob.solutionAr : prob.solutionEn
						})
					]
				}, idx))
			}),
			activeTab === "lab" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2 gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl border p-5 space-y-3 ${subCardCls}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-sm font-black text-sky-500 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FlaskConical, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? data.labProtocol.titleAr : data.labProtocol.titleEn })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs leading-relaxed",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isAr ? "الهدف: " : "Objective: " }), isAr ? data.labProtocol.objectiveAr : data.labProtocol.objectiveEn]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold mb-1",
							children: isAr ? "الأجهزة والمعدات:" : "Equipment:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "list-disc list-inside text-xs space-y-1",
							children: (isAr ? data.labProtocol.equipmentAr : data.labProtocol.equipmentEn).map((eq, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: eq }, idx))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold mb-1",
							children: isAr ? "خطوات التنفيذ:" : "Procedure:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "list-decimal list-inside text-xs space-y-1 leading-relaxed",
							children: (isAr ? data.labProtocol.stepsAr : data.labProtocol.stepsEn).map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: st }, idx))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs leading-relaxed border-t border-current/10 pt-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: isAr ? "تفسير النتائج: " : "Interpretation: " }), isAr ? data.labProtocol.interpretationAr : data.labProtocol.interpretationEn]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] text-amber-500",
							children: isAr ? data.labProtocol.acceptanceNoteAr : data.labProtocol.acceptanceNoteEn
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl border p-5 space-y-3 ${subCardCls}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h4", {
							className: "text-sm font-black text-amber-500 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { className: "w-4 h-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? data.capstoneProject.titleAr : data.capstoneProject.titleEn })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm leading-relaxed",
							children: isAr ? data.capstoneProject.briefAr : data.capstoneProject.briefEn
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold mb-1.5",
							children: isAr ? "مخرجات المشروع المطلوبة:" : "Required Deliverables:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-1.5 text-xs",
							children: (isAr ? data.capstoneProject.deliverablesAr : data.capstoneProject.deliverablesEn).map((del, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: del })]
							}, idx))
						})] })
					]
				})]
			}),
			activeTab === "standards" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-2xl border p-4 space-y-3 ${subCardCls}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-black",
							children: isAr ? "مجال تطبيق المعايير والأكواد" : "Standards & Code Scope Matrix"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "overflow-x-auto",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
								className: "w-full text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
									className: "border-b border-current/10",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 text-start font-mono",
											children: isAr ? "المعيار" : "Code"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 text-start",
											children: isAr ? "مجال التطبيق" : "Scope"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
											className: "py-2 text-start",
											children: isAr ? "ملاحظة الإصدار" : "Edition Note"
										})
									]
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
									className: "divide-y divide-current/5",
									children: data.standardsScope.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2 font-mono font-bold text-amber-500",
											children: st.code
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: "py-2",
											children: isAr ? st.scopeAr : st.scopeEn
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
											className: `py-2 ${mutedCls}`,
											children: isAr ? st.editionNoteAr : st.editionNoteEn
										})
									] }, st.code))
								})]
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `rounded-2xl border p-4 space-y-2.5 ${subCardCls}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
							className: "text-sm font-black",
							children: isAr ? "المراجع العلمية لهذا الكتاب" : "Volume Academic References"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-2 text-xs",
							children: data.references.map((ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "border-b border-current/5 pb-2 last:border-b-0 last:pb-0",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "font-bold",
										children: ref.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-amber-500 text-[11px]",
										children: ref.authorOrBody
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: `text-[11px] ${mutedCls}`,
										children: isAr ? ref.relevanceAr : ref.relevanceEn
									})
								]
							}, ref.title))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs leading-relaxed flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "w-4 h-4 text-amber-500 shrink-0 mt-0.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isAr ? data.technicalReviewNoteAr : data.technicalReviewNoteEn })]
					})
				]
			}),
			activeTab === "glossary" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid lg:grid-cols-2 gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl border p-4 space-y-3 ${subCardCls}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center justify-between gap-2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
								className: "text-sm font-black",
								children: isAr ? "القاموس الهندسي (AR/EN)" : "Bilingual Glossary (AR/EN)"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: `absolute top-2.5 ${isAr ? "right-3" : "left-3"} w-3.5 h-3.5 ${mutedCls}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "search",
								value: glossaryQuery,
								onChange: (e) => setGlossaryQuery(e.target.value),
								placeholder: isAr ? "ابحث في المصطلحات..." : "Search glossary terms...",
								className: `w-full rounded-xl border border-current/15 bg-transparent py-2 text-xs focus:outline-none focus:border-amber-500 ${isAr ? "pr-9 pl-3" : "pl-9 pr-3"}`
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "space-y-3",
							children: filteredGlossary.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "border-b border-current/10 pb-2 last:border-b-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dt", {
									className: "text-xs font-black",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.termEn }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mx-2 opacity-40",
											children: "·"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-amber-500",
											children: item.termAr
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: `text-xs mt-0.5 leading-relaxed ${mutedCls}`,
									children: isAr ? item.definitionAr : item.definitionEn
								})]
							}, item.termEn))
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `rounded-2xl border p-4 space-y-4 ${subCardCls}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
						className: "text-sm font-black",
						children: isAr ? "بنك أسئلة نهاية الكتاب (اختيار / حسابي / مقالي)" : "End-of-Volume Exam Bank"
					}), data.examQuestions.map((q, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b border-current/10 pb-3 last:border-b-0 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between text-[10px] font-mono uppercase text-amber-500",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: q.type }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Q", idx + 1] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-bold leading-relaxed",
								children: isAr ? q.promptAr : q.promptEn
							}),
							q.type === "mcq" && q.optionsAr && q.optionsEn && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1.5",
								children: (isAr ? q.optionsAr : q.optionsEn).map((opt, oIdx) => {
									const chosen = examSelections[idx];
									const answered = chosen !== void 0;
									const isCorrect = oIdx === q.correctIndex;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => updateProgress((prev) => ({
											...prev,
											examSelections: {
												...prev.examSelections,
												[idx]: oIdx
											}
										})),
										className: `w-full text-start px-3 py-2 rounded-lg border text-xs cursor-pointer transition ${answered && isCorrect ? "border-emerald-500 bg-emerald-500/15 font-bold" : answered && chosen === oIdx ? "border-rose-500 bg-rose-500/15" : "border-current/15 hover:border-amber-500"}`,
										children: opt
									}, oIdx);
								})
							}),
							q.type !== "mcq" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setRevealedSolutions((p) => ({
										...p,
										[1e3 + idx]: !p[1e3 + idx]
									})),
									className: "px-3 py-1 rounded-lg border border-emerald-500/40 text-emerald-500 text-xs font-bold cursor-pointer",
									children: revealedSolutions[1e3 + idx] ? isAr ? "إخفاء الإجابة" : "Hide Answer" : isAr ? "إظهار الإجابة النموذجية" : "Show Model Answer"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"data-testid": `academic-open-exam-done-${idx}`,
									onClick: () => updateProgress((prev) => ({
										...prev,
										openExamDone: prev.openExamDone.includes(idx) ? prev.openExamDone.filter((i) => i !== idx) : [...prev.openExamDone, idx]
									})),
									className: `inline-flex items-center gap-1 px-3 py-1 rounded-lg border text-xs font-bold cursor-pointer transition ${progress.openExamDone.includes(idx) ? "bg-emerald-500 text-slate-950 border-emerald-400" : "border-amber-500/40 text-amber-500 hover:bg-amber-500/10"}`,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: progress.openExamDone.includes(idx) ? isAr ? "تمت المراجعة ✓" : "Reviewed ✓" : isAr ? "تحديد كمُراجع" : "Mark Reviewed" })]
								})]
							}),
							(q.type === "mcq" && examSelections[idx] !== void 0 || revealedSolutions[1e3 + idx]) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs text-emerald-500 font-semibold pt-1",
								children: isAr ? q.answerAr : q.answerEn
							})
						]
					}, idx))]
				})]
			})
		]
	});
};
//#endregion
export { BookMarked as C, Calculator as S, require_react as T, ClipboardList as _, NDT_TEXTBOOK_MANIFEST as a, ChevronUp as b, Target as c, RotateCcw as d, Library as f, Compass as g, FlaskConical as h, ACADEMIC_BOOK_ENRICHMENTS as i, ShieldCheck as l, GraduationCap as m, AcademicCompanionPanel as n, require_jsx_runtime as o, Layers as p, FormulaDisplay as r, TriangleAlert as s, AcademicAuditShelfBanner as t, Search as u, CircleQuestionMark as v, createLucideIcon as w, ChevronDown as x, CircleCheck as y };
