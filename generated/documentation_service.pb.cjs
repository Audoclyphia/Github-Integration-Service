/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars*/
"use strict";

var $protobuf = require("protobufjs/minimal");

// Common aliases
var $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;

// Exported root namespace
var $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

$root.documentation = (function() {

    /**
     * Namespace documentation.
     * @exports documentation
     * @namespace
     */
    var documentation = {};

    documentation.Repository = (function() {

        /**
         * Properties of a Repository.
         * @memberof documentation
         * @interface IRepository
         * @property {string|null} [name] Repository name
         * @property {string|null} [owner] Repository owner
         * @property {string|null} [fullName] Repository fullName
         * @property {string|null} [description] Repository description
         * @property {string|null} [language] Repository language
         * @property {Array.<string>|null} [topics] Repository topics
         * @property {string|null} [defaultBranch] Repository defaultBranch
         * @property {string|null} [cloneUrl] Repository cloneUrl
         * @property {string|null} [htmlUrl] Repository htmlUrl
         * @property {boolean|null} [isPrivate] Repository isPrivate
         * @property {number|Long|null} [size] Repository size
         * @property {number|null} [forksCount] Repository forksCount
         * @property {number|null} [stargazersCount] Repository stargazersCount
         * @property {number|null} [watchersCount] Repository watchersCount
         * @property {number|null} [openIssuesCount] Repository openIssuesCount
         */

        /**
         * Constructs a new Repository.
         * @memberof documentation
         * @classdesc Represents a Repository.
         * @implements IRepository
         * @constructor
         * @param {documentation.IRepository=} [properties] Properties to set
         */
        function Repository(properties) {
            this.topics = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Repository name.
         * @member {string} name
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.name = "";

        /**
         * Repository owner.
         * @member {string} owner
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.owner = "";

        /**
         * Repository fullName.
         * @member {string} fullName
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.fullName = "";

        /**
         * Repository description.
         * @member {string|null|undefined} description
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.description = null;

        /**
         * Repository language.
         * @member {string|null|undefined} language
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.language = null;

        /**
         * Repository topics.
         * @member {Array.<string>} topics
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.topics = $util.emptyArray;

        /**
         * Repository defaultBranch.
         * @member {string} defaultBranch
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.defaultBranch = "";

        /**
         * Repository cloneUrl.
         * @member {string} cloneUrl
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.cloneUrl = "";

        /**
         * Repository htmlUrl.
         * @member {string} htmlUrl
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.htmlUrl = "";

        /**
         * Repository isPrivate.
         * @member {boolean} isPrivate
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.isPrivate = false;

        /**
         * Repository size.
         * @member {number|Long} size
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.size = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Repository forksCount.
         * @member {number} forksCount
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.forksCount = 0;

        /**
         * Repository stargazersCount.
         * @member {number} stargazersCount
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.stargazersCount = 0;

        /**
         * Repository watchersCount.
         * @member {number} watchersCount
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.watchersCount = 0;

        /**
         * Repository openIssuesCount.
         * @member {number} openIssuesCount
         * @memberof documentation.Repository
         * @instance
         */
        Repository.prototype.openIssuesCount = 0;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Repository.prototype, "_description", {
            get: $util.oneOfGetter($oneOfFields = ["description"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Repository.prototype, "_language", {
            get: $util.oneOfGetter($oneOfFields = ["language"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new Repository instance using the specified properties.
         * @function create
         * @memberof documentation.Repository
         * @static
         * @param {documentation.IRepository=} [properties] Properties to set
         * @returns {documentation.Repository} Repository instance
         */
        Repository.create = function create(properties) {
            return new Repository(properties);
        };

        /**
         * Encodes the specified Repository message. Does not implicitly {@link documentation.Repository.verify|verify} messages.
         * @function encode
         * @memberof documentation.Repository
         * @static
         * @param {documentation.IRepository} message Repository message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Repository.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.name);
            if (message.owner != null && Object.hasOwnProperty.call(message, "owner"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.owner);
            if (message.fullName != null && Object.hasOwnProperty.call(message, "fullName"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.fullName);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.description);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.language);
            if (message.topics != null && message.topics.length)
                for (var i = 0; i < message.topics.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).string(message.topics[i]);
            if (message.defaultBranch != null && Object.hasOwnProperty.call(message, "defaultBranch"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.defaultBranch);
            if (message.cloneUrl != null && Object.hasOwnProperty.call(message, "cloneUrl"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.cloneUrl);
            if (message.htmlUrl != null && Object.hasOwnProperty.call(message, "htmlUrl"))
                writer.uint32(/* id 9, wireType 2 =*/74).string(message.htmlUrl);
            if (message.isPrivate != null && Object.hasOwnProperty.call(message, "isPrivate"))
                writer.uint32(/* id 10, wireType 0 =*/80).bool(message.isPrivate);
            if (message.size != null && Object.hasOwnProperty.call(message, "size"))
                writer.uint32(/* id 11, wireType 0 =*/88).int64(message.size);
            if (message.forksCount != null && Object.hasOwnProperty.call(message, "forksCount"))
                writer.uint32(/* id 12, wireType 0 =*/96).int32(message.forksCount);
            if (message.stargazersCount != null && Object.hasOwnProperty.call(message, "stargazersCount"))
                writer.uint32(/* id 13, wireType 0 =*/104).int32(message.stargazersCount);
            if (message.watchersCount != null && Object.hasOwnProperty.call(message, "watchersCount"))
                writer.uint32(/* id 14, wireType 0 =*/112).int32(message.watchersCount);
            if (message.openIssuesCount != null && Object.hasOwnProperty.call(message, "openIssuesCount"))
                writer.uint32(/* id 15, wireType 0 =*/120).int32(message.openIssuesCount);
            return writer;
        };

        /**
         * Encodes the specified Repository message, length delimited. Does not implicitly {@link documentation.Repository.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.Repository
         * @static
         * @param {documentation.IRepository} message Repository message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Repository.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Repository message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.Repository
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.Repository} Repository
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Repository.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.Repository();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.name = reader.string();
                        break;
                    }
                case 2: {
                        message.owner = reader.string();
                        break;
                    }
                case 3: {
                        message.fullName = reader.string();
                        break;
                    }
                case 4: {
                        message.description = reader.string();
                        break;
                    }
                case 5: {
                        message.language = reader.string();
                        break;
                    }
                case 6: {
                        if (!(message.topics && message.topics.length))
                            message.topics = [];
                        message.topics.push(reader.string());
                        break;
                    }
                case 7: {
                        message.defaultBranch = reader.string();
                        break;
                    }
                case 8: {
                        message.cloneUrl = reader.string();
                        break;
                    }
                case 9: {
                        message.htmlUrl = reader.string();
                        break;
                    }
                case 10: {
                        message.isPrivate = reader.bool();
                        break;
                    }
                case 11: {
                        message.size = reader.int64();
                        break;
                    }
                case 12: {
                        message.forksCount = reader.int32();
                        break;
                    }
                case 13: {
                        message.stargazersCount = reader.int32();
                        break;
                    }
                case 14: {
                        message.watchersCount = reader.int32();
                        break;
                    }
                case 15: {
                        message.openIssuesCount = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Repository message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.Repository
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.Repository} Repository
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Repository.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Repository message.
         * @function verify
         * @memberof documentation.Repository
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Repository.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.owner != null && message.hasOwnProperty("owner"))
                if (!$util.isString(message.owner))
                    return "owner: string expected";
            if (message.fullName != null && message.hasOwnProperty("fullName"))
                if (!$util.isString(message.fullName))
                    return "fullName: string expected";
            if (message.description != null && message.hasOwnProperty("description")) {
                properties._description = 1;
                if (!$util.isString(message.description))
                    return "description: string expected";
            }
            if (message.language != null && message.hasOwnProperty("language")) {
                properties._language = 1;
                if (!$util.isString(message.language))
                    return "language: string expected";
            }
            if (message.topics != null && message.hasOwnProperty("topics")) {
                if (!Array.isArray(message.topics))
                    return "topics: array expected";
                for (var i = 0; i < message.topics.length; ++i)
                    if (!$util.isString(message.topics[i]))
                        return "topics: string[] expected";
            }
            if (message.defaultBranch != null && message.hasOwnProperty("defaultBranch"))
                if (!$util.isString(message.defaultBranch))
                    return "defaultBranch: string expected";
            if (message.cloneUrl != null && message.hasOwnProperty("cloneUrl"))
                if (!$util.isString(message.cloneUrl))
                    return "cloneUrl: string expected";
            if (message.htmlUrl != null && message.hasOwnProperty("htmlUrl"))
                if (!$util.isString(message.htmlUrl))
                    return "htmlUrl: string expected";
            if (message.isPrivate != null && message.hasOwnProperty("isPrivate"))
                if (typeof message.isPrivate !== "boolean")
                    return "isPrivate: boolean expected";
            if (message.size != null && message.hasOwnProperty("size"))
                if (!$util.isInteger(message.size) && !(message.size && $util.isInteger(message.size.low) && $util.isInteger(message.size.high)))
                    return "size: integer|Long expected";
            if (message.forksCount != null && message.hasOwnProperty("forksCount"))
                if (!$util.isInteger(message.forksCount))
                    return "forksCount: integer expected";
            if (message.stargazersCount != null && message.hasOwnProperty("stargazersCount"))
                if (!$util.isInteger(message.stargazersCount))
                    return "stargazersCount: integer expected";
            if (message.watchersCount != null && message.hasOwnProperty("watchersCount"))
                if (!$util.isInteger(message.watchersCount))
                    return "watchersCount: integer expected";
            if (message.openIssuesCount != null && message.hasOwnProperty("openIssuesCount"))
                if (!$util.isInteger(message.openIssuesCount))
                    return "openIssuesCount: integer expected";
            return null;
        };

        /**
         * Creates a Repository message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.Repository
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.Repository} Repository
         */
        Repository.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.Repository)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.Repository();
            if (object.name != null)
                message.name = String(object.name);
            if (object.owner != null)
                message.owner = String(object.owner);
            if (object.fullName != null)
                message.fullName = String(object.fullName);
            if (object.description != null)
                message.description = String(object.description);
            if (object.language != null)
                message.language = String(object.language);
            if (object.topics) {
                if (!Array.isArray(object.topics))
                    throw TypeError(".documentation.Repository.topics: array expected");
                message.topics = [];
                for (var i = 0; i < object.topics.length; ++i)
                    message.topics[i] = String(object.topics[i]);
            }
            if (object.defaultBranch != null)
                message.defaultBranch = String(object.defaultBranch);
            if (object.cloneUrl != null)
                message.cloneUrl = String(object.cloneUrl);
            if (object.htmlUrl != null)
                message.htmlUrl = String(object.htmlUrl);
            if (object.isPrivate != null)
                message.isPrivate = Boolean(object.isPrivate);
            if (object.size != null)
                if ($util.Long)
                    (message.size = $util.Long.fromValue(object.size)).unsigned = false;
                else if (typeof object.size === "string")
                    message.size = parseInt(object.size, 10);
                else if (typeof object.size === "number")
                    message.size = object.size;
                else if (typeof object.size === "object")
                    message.size = new $util.LongBits(object.size.low >>> 0, object.size.high >>> 0).toNumber();
            if (object.forksCount != null)
                message.forksCount = object.forksCount | 0;
            if (object.stargazersCount != null)
                message.stargazersCount = object.stargazersCount | 0;
            if (object.watchersCount != null)
                message.watchersCount = object.watchersCount | 0;
            if (object.openIssuesCount != null)
                message.openIssuesCount = object.openIssuesCount | 0;
            return message;
        };

        /**
         * Creates a plain object from a Repository message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.Repository
         * @static
         * @param {documentation.Repository} message Repository
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Repository.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.topics = [];
            if (options.defaults) {
                object.name = "";
                object.owner = "";
                object.fullName = "";
                object.defaultBranch = "";
                object.cloneUrl = "";
                object.htmlUrl = "";
                object.isPrivate = false;
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.size = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.size = options.longs === String ? "0" : 0;
                object.forksCount = 0;
                object.stargazersCount = 0;
                object.watchersCount = 0;
                object.openIssuesCount = 0;
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.owner != null && message.hasOwnProperty("owner"))
                object.owner = message.owner;
            if (message.fullName != null && message.hasOwnProperty("fullName"))
                object.fullName = message.fullName;
            if (message.description != null && message.hasOwnProperty("description")) {
                object.description = message.description;
                if (options.oneofs)
                    object._description = "description";
            }
            if (message.language != null && message.hasOwnProperty("language")) {
                object.language = message.language;
                if (options.oneofs)
                    object._language = "language";
            }
            if (message.topics && message.topics.length) {
                object.topics = [];
                for (var j = 0; j < message.topics.length; ++j)
                    object.topics[j] = message.topics[j];
            }
            if (message.defaultBranch != null && message.hasOwnProperty("defaultBranch"))
                object.defaultBranch = message.defaultBranch;
            if (message.cloneUrl != null && message.hasOwnProperty("cloneUrl"))
                object.cloneUrl = message.cloneUrl;
            if (message.htmlUrl != null && message.hasOwnProperty("htmlUrl"))
                object.htmlUrl = message.htmlUrl;
            if (message.isPrivate != null && message.hasOwnProperty("isPrivate"))
                object.isPrivate = message.isPrivate;
            if (message.size != null && message.hasOwnProperty("size"))
                if (typeof message.size === "number")
                    object.size = options.longs === String ? String(message.size) : message.size;
                else
                    object.size = options.longs === String ? $util.Long.prototype.toString.call(message.size) : options.longs === Number ? new $util.LongBits(message.size.low >>> 0, message.size.high >>> 0).toNumber() : message.size;
            if (message.forksCount != null && message.hasOwnProperty("forksCount"))
                object.forksCount = message.forksCount;
            if (message.stargazersCount != null && message.hasOwnProperty("stargazersCount"))
                object.stargazersCount = message.stargazersCount;
            if (message.watchersCount != null && message.hasOwnProperty("watchersCount"))
                object.watchersCount = message.watchersCount;
            if (message.openIssuesCount != null && message.hasOwnProperty("openIssuesCount"))
                object.openIssuesCount = message.openIssuesCount;
            return object;
        };

        /**
         * Converts this Repository to JSON.
         * @function toJSON
         * @memberof documentation.Repository
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Repository.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Repository
         * @function getTypeUrl
         * @memberof documentation.Repository
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Repository.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.Repository";
        };

        return Repository;
    })();

    documentation.Installation = (function() {

        /**
         * Properties of an Installation.
         * @memberof documentation
         * @interface IInstallation
         * @property {string|null} [id] Installation id
         * @property {string|null} [accountLogin] Installation accountLogin
         * @property {string|null} [accountType] Installation accountType
         * @property {Array.<string>|null} [permissions] Installation permissions
         * @property {Array.<string>|null} [events] Installation events
         * @property {google.protobuf.ITimestamp|null} [createdAt] Installation createdAt
         */

        /**
         * Constructs a new Installation.
         * @memberof documentation
         * @classdesc Represents an Installation.
         * @implements IInstallation
         * @constructor
         * @param {documentation.IInstallation=} [properties] Properties to set
         */
        function Installation(properties) {
            this.permissions = [];
            this.events = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Installation id.
         * @member {string} id
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.id = "";

        /**
         * Installation accountLogin.
         * @member {string} accountLogin
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.accountLogin = "";

        /**
         * Installation accountType.
         * @member {string} accountType
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.accountType = "";

        /**
         * Installation permissions.
         * @member {Array.<string>} permissions
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.permissions = $util.emptyArray;

        /**
         * Installation events.
         * @member {Array.<string>} events
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.events = $util.emptyArray;

        /**
         * Installation createdAt.
         * @member {google.protobuf.ITimestamp|null|undefined} createdAt
         * @memberof documentation.Installation
         * @instance
         */
        Installation.prototype.createdAt = null;

        /**
         * Creates a new Installation instance using the specified properties.
         * @function create
         * @memberof documentation.Installation
         * @static
         * @param {documentation.IInstallation=} [properties] Properties to set
         * @returns {documentation.Installation} Installation instance
         */
        Installation.create = function create(properties) {
            return new Installation(properties);
        };

        /**
         * Encodes the specified Installation message. Does not implicitly {@link documentation.Installation.verify|verify} messages.
         * @function encode
         * @memberof documentation.Installation
         * @static
         * @param {documentation.IInstallation} message Installation message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Installation.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.id);
            if (message.accountLogin != null && Object.hasOwnProperty.call(message, "accountLogin"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.accountLogin);
            if (message.accountType != null && Object.hasOwnProperty.call(message, "accountType"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.accountType);
            if (message.permissions != null && message.permissions.length)
                for (var i = 0; i < message.permissions.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.permissions[i]);
            if (message.events != null && message.events.length)
                for (var i = 0; i < message.events.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.events[i]);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                $root.google.protobuf.Timestamp.encode(message.createdAt, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified Installation message, length delimited. Does not implicitly {@link documentation.Installation.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.Installation
         * @static
         * @param {documentation.IInstallation} message Installation message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Installation.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an Installation message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.Installation
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.Installation} Installation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Installation.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.Installation();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.id = reader.string();
                        break;
                    }
                case 2: {
                        message.accountLogin = reader.string();
                        break;
                    }
                case 3: {
                        message.accountType = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.permissions && message.permissions.length))
                            message.permissions = [];
                        message.permissions.push(reader.string());
                        break;
                    }
                case 5: {
                        if (!(message.events && message.events.length))
                            message.events = [];
                        message.events.push(reader.string());
                        break;
                    }
                case 6: {
                        message.createdAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an Installation message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.Installation
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.Installation} Installation
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Installation.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Installation message.
         * @function verify
         * @memberof documentation.Installation
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Installation.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            if (message.accountLogin != null && message.hasOwnProperty("accountLogin"))
                if (!$util.isString(message.accountLogin))
                    return "accountLogin: string expected";
            if (message.accountType != null && message.hasOwnProperty("accountType"))
                if (!$util.isString(message.accountType))
                    return "accountType: string expected";
            if (message.permissions != null && message.hasOwnProperty("permissions")) {
                if (!Array.isArray(message.permissions))
                    return "permissions: array expected";
                for (var i = 0; i < message.permissions.length; ++i)
                    if (!$util.isString(message.permissions[i]))
                        return "permissions: string[] expected";
            }
            if (message.events != null && message.hasOwnProperty("events")) {
                if (!Array.isArray(message.events))
                    return "events: array expected";
                for (var i = 0; i < message.events.length; ++i)
                    if (!$util.isString(message.events[i]))
                        return "events: string[] expected";
            }
            if (message.createdAt != null && message.hasOwnProperty("createdAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.createdAt, long + 1);
                if (error)
                    return "createdAt." + error;
            }
            return null;
        };

        /**
         * Creates an Installation message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.Installation
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.Installation} Installation
         */
        Installation.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.Installation)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.Installation();
            if (object.id != null)
                message.id = String(object.id);
            if (object.accountLogin != null)
                message.accountLogin = String(object.accountLogin);
            if (object.accountType != null)
                message.accountType = String(object.accountType);
            if (object.permissions) {
                if (!Array.isArray(object.permissions))
                    throw TypeError(".documentation.Installation.permissions: array expected");
                message.permissions = [];
                for (var i = 0; i < object.permissions.length; ++i)
                    message.permissions[i] = String(object.permissions[i]);
            }
            if (object.events) {
                if (!Array.isArray(object.events))
                    throw TypeError(".documentation.Installation.events: array expected");
                message.events = [];
                for (var i = 0; i < object.events.length; ++i)
                    message.events[i] = String(object.events[i]);
            }
            if (object.createdAt != null) {
                if (typeof object.createdAt !== "object")
                    throw TypeError(".documentation.Installation.createdAt: object expected");
                message.createdAt = $root.google.protobuf.Timestamp.fromObject(object.createdAt, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from an Installation message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.Installation
         * @static
         * @param {documentation.Installation} message Installation
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Installation.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.permissions = [];
                object.events = [];
            }
            if (options.defaults) {
                object.id = "";
                object.accountLogin = "";
                object.accountType = "";
                object.createdAt = null;
            }
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            if (message.accountLogin != null && message.hasOwnProperty("accountLogin"))
                object.accountLogin = message.accountLogin;
            if (message.accountType != null && message.hasOwnProperty("accountType"))
                object.accountType = message.accountType;
            if (message.permissions && message.permissions.length) {
                object.permissions = [];
                for (var j = 0; j < message.permissions.length; ++j)
                    object.permissions[j] = message.permissions[j];
            }
            if (message.events && message.events.length) {
                object.events = [];
                for (var j = 0; j < message.events.length; ++j)
                    object.events[j] = message.events[j];
            }
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                object.createdAt = $root.google.protobuf.Timestamp.toObject(message.createdAt, options);
            return object;
        };

        /**
         * Converts this Installation to JSON.
         * @function toJSON
         * @memberof documentation.Installation
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Installation.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Installation
         * @function getTypeUrl
         * @memberof documentation.Installation
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Installation.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.Installation";
        };

        return Installation;
    })();

    documentation.User = (function() {

        /**
         * Properties of a User.
         * @memberof documentation
         * @interface IUser
         * @property {string|null} [login] User login
         * @property {string|null} [id] User id
         * @property {string|null} [avatarUrl] User avatarUrl
         * @property {string|null} [name] User name
         * @property {string|null} [email] User email
         */

        /**
         * Constructs a new User.
         * @memberof documentation
         * @classdesc Represents a User.
         * @implements IUser
         * @constructor
         * @param {documentation.IUser=} [properties] Properties to set
         */
        function User(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * User login.
         * @member {string} login
         * @memberof documentation.User
         * @instance
         */
        User.prototype.login = "";

        /**
         * User id.
         * @member {string} id
         * @memberof documentation.User
         * @instance
         */
        User.prototype.id = "";

        /**
         * User avatarUrl.
         * @member {string} avatarUrl
         * @memberof documentation.User
         * @instance
         */
        User.prototype.avatarUrl = "";

        /**
         * User name.
         * @member {string|null|undefined} name
         * @memberof documentation.User
         * @instance
         */
        User.prototype.name = null;

        /**
         * User email.
         * @member {string|null|undefined} email
         * @memberof documentation.User
         * @instance
         */
        User.prototype.email = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(User.prototype, "_name", {
            get: $util.oneOfGetter($oneOfFields = ["name"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(User.prototype, "_email", {
            get: $util.oneOfGetter($oneOfFields = ["email"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new User instance using the specified properties.
         * @function create
         * @memberof documentation.User
         * @static
         * @param {documentation.IUser=} [properties] Properties to set
         * @returns {documentation.User} User instance
         */
        User.create = function create(properties) {
            return new User(properties);
        };

        /**
         * Encodes the specified User message. Does not implicitly {@link documentation.User.verify|verify} messages.
         * @function encode
         * @memberof documentation.User
         * @static
         * @param {documentation.IUser} message User message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        User.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.login != null && Object.hasOwnProperty.call(message, "login"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.login);
            if (message.id != null && Object.hasOwnProperty.call(message, "id"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.id);
            if (message.avatarUrl != null && Object.hasOwnProperty.call(message, "avatarUrl"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.avatarUrl);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
            if (message.email != null && Object.hasOwnProperty.call(message, "email"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.email);
            return writer;
        };

        /**
         * Encodes the specified User message, length delimited. Does not implicitly {@link documentation.User.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.User
         * @static
         * @param {documentation.IUser} message User message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        User.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a User message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.User
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.User} User
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        User.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.User();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.login = reader.string();
                        break;
                    }
                case 2: {
                        message.id = reader.string();
                        break;
                    }
                case 3: {
                        message.avatarUrl = reader.string();
                        break;
                    }
                case 4: {
                        message.name = reader.string();
                        break;
                    }
                case 5: {
                        message.email = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a User message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.User
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.User} User
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        User.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a User message.
         * @function verify
         * @memberof documentation.User
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        User.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.login != null && message.hasOwnProperty("login"))
                if (!$util.isString(message.login))
                    return "login: string expected";
            if (message.id != null && message.hasOwnProperty("id"))
                if (!$util.isString(message.id))
                    return "id: string expected";
            if (message.avatarUrl != null && message.hasOwnProperty("avatarUrl"))
                if (!$util.isString(message.avatarUrl))
                    return "avatarUrl: string expected";
            if (message.name != null && message.hasOwnProperty("name")) {
                properties._name = 1;
                if (!$util.isString(message.name))
                    return "name: string expected";
            }
            if (message.email != null && message.hasOwnProperty("email")) {
                properties._email = 1;
                if (!$util.isString(message.email))
                    return "email: string expected";
            }
            return null;
        };

        /**
         * Creates a User message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.User
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.User} User
         */
        User.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.User)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.User();
            if (object.login != null)
                message.login = String(object.login);
            if (object.id != null)
                message.id = String(object.id);
            if (object.avatarUrl != null)
                message.avatarUrl = String(object.avatarUrl);
            if (object.name != null)
                message.name = String(object.name);
            if (object.email != null)
                message.email = String(object.email);
            return message;
        };

        /**
         * Creates a plain object from a User message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.User
         * @static
         * @param {documentation.User} message User
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        User.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.login = "";
                object.id = "";
                object.avatarUrl = "";
            }
            if (message.login != null && message.hasOwnProperty("login"))
                object.login = message.login;
            if (message.id != null && message.hasOwnProperty("id"))
                object.id = message.id;
            if (message.avatarUrl != null && message.hasOwnProperty("avatarUrl"))
                object.avatarUrl = message.avatarUrl;
            if (message.name != null && message.hasOwnProperty("name")) {
                object.name = message.name;
                if (options.oneofs)
                    object._name = "name";
            }
            if (message.email != null && message.hasOwnProperty("email")) {
                object.email = message.email;
                if (options.oneofs)
                    object._email = "email";
            }
            return object;
        };

        /**
         * Converts this User to JSON.
         * @function toJSON
         * @memberof documentation.User
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        User.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for User
         * @function getTypeUrl
         * @memberof documentation.User
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        User.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.User";
        };

        return User;
    })();

    documentation.Commit = (function() {

        /**
         * Properties of a Commit.
         * @memberof documentation
         * @interface ICommit
         * @property {string|null} [sha] Commit sha
         * @property {string|null} [message] Commit message
         * @property {documentation.IUser|null} [author] Commit author
         * @property {documentation.IUser|null} [committer] Commit committer
         * @property {google.protobuf.ITimestamp|null} [timestamp] Commit timestamp
         * @property {string|null} [url] Commit url
         * @property {Array.<string>|null} [parents] Commit parents
         */

        /**
         * Constructs a new Commit.
         * @memberof documentation
         * @classdesc Represents a Commit.
         * @implements ICommit
         * @constructor
         * @param {documentation.ICommit=} [properties] Properties to set
         */
        function Commit(properties) {
            this.parents = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Commit sha.
         * @member {string} sha
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.sha = "";

        /**
         * Commit message.
         * @member {string} message
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.message = "";

        /**
         * Commit author.
         * @member {documentation.IUser|null|undefined} author
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.author = null;

        /**
         * Commit committer.
         * @member {documentation.IUser|null|undefined} committer
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.committer = null;

        /**
         * Commit timestamp.
         * @member {google.protobuf.ITimestamp|null|undefined} timestamp
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.timestamp = null;

        /**
         * Commit url.
         * @member {string} url
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.url = "";

        /**
         * Commit parents.
         * @member {Array.<string>} parents
         * @memberof documentation.Commit
         * @instance
         */
        Commit.prototype.parents = $util.emptyArray;

        /**
         * Creates a new Commit instance using the specified properties.
         * @function create
         * @memberof documentation.Commit
         * @static
         * @param {documentation.ICommit=} [properties] Properties to set
         * @returns {documentation.Commit} Commit instance
         */
        Commit.create = function create(properties) {
            return new Commit(properties);
        };

        /**
         * Encodes the specified Commit message. Does not implicitly {@link documentation.Commit.verify|verify} messages.
         * @function encode
         * @memberof documentation.Commit
         * @static
         * @param {documentation.ICommit} message Commit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Commit.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.sha != null && Object.hasOwnProperty.call(message, "sha"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.sha);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            if (message.author != null && Object.hasOwnProperty.call(message, "author"))
                $root.documentation.User.encode(message.author, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.committer != null && Object.hasOwnProperty.call(message, "committer"))
                $root.documentation.User.encode(message.committer, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.timestamp != null && Object.hasOwnProperty.call(message, "timestamp"))
                $root.google.protobuf.Timestamp.encode(message.timestamp, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.url != null && Object.hasOwnProperty.call(message, "url"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.url);
            if (message.parents != null && message.parents.length)
                for (var i = 0; i < message.parents.length; ++i)
                    writer.uint32(/* id 7, wireType 2 =*/58).string(message.parents[i]);
            return writer;
        };

        /**
         * Encodes the specified Commit message, length delimited. Does not implicitly {@link documentation.Commit.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.Commit
         * @static
         * @param {documentation.ICommit} message Commit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Commit.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Commit message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.Commit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.Commit} Commit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Commit.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.Commit();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.sha = reader.string();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                case 3: {
                        message.author = $root.documentation.User.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.committer = $root.documentation.User.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.timestamp = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.url = reader.string();
                        break;
                    }
                case 7: {
                        if (!(message.parents && message.parents.length))
                            message.parents = [];
                        message.parents.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Commit message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.Commit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.Commit} Commit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Commit.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Commit message.
         * @function verify
         * @memberof documentation.Commit
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Commit.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.sha != null && message.hasOwnProperty("sha"))
                if (!$util.isString(message.sha))
                    return "sha: string expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            if (message.author != null && message.hasOwnProperty("author")) {
                var error = $root.documentation.User.verify(message.author, long + 1);
                if (error)
                    return "author." + error;
            }
            if (message.committer != null && message.hasOwnProperty("committer")) {
                var error = $root.documentation.User.verify(message.committer, long + 1);
                if (error)
                    return "committer." + error;
            }
            if (message.timestamp != null && message.hasOwnProperty("timestamp")) {
                var error = $root.google.protobuf.Timestamp.verify(message.timestamp, long + 1);
                if (error)
                    return "timestamp." + error;
            }
            if (message.url != null && message.hasOwnProperty("url"))
                if (!$util.isString(message.url))
                    return "url: string expected";
            if (message.parents != null && message.hasOwnProperty("parents")) {
                if (!Array.isArray(message.parents))
                    return "parents: array expected";
                for (var i = 0; i < message.parents.length; ++i)
                    if (!$util.isString(message.parents[i]))
                        return "parents: string[] expected";
            }
            return null;
        };

        /**
         * Creates a Commit message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.Commit
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.Commit} Commit
         */
        Commit.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.Commit)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.Commit();
            if (object.sha != null)
                message.sha = String(object.sha);
            if (object.message != null)
                message.message = String(object.message);
            if (object.author != null) {
                if (typeof object.author !== "object")
                    throw TypeError(".documentation.Commit.author: object expected");
                message.author = $root.documentation.User.fromObject(object.author, long + 1);
            }
            if (object.committer != null) {
                if (typeof object.committer !== "object")
                    throw TypeError(".documentation.Commit.committer: object expected");
                message.committer = $root.documentation.User.fromObject(object.committer, long + 1);
            }
            if (object.timestamp != null) {
                if (typeof object.timestamp !== "object")
                    throw TypeError(".documentation.Commit.timestamp: object expected");
                message.timestamp = $root.google.protobuf.Timestamp.fromObject(object.timestamp, long + 1);
            }
            if (object.url != null)
                message.url = String(object.url);
            if (object.parents) {
                if (!Array.isArray(object.parents))
                    throw TypeError(".documentation.Commit.parents: array expected");
                message.parents = [];
                for (var i = 0; i < object.parents.length; ++i)
                    message.parents[i] = String(object.parents[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a Commit message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.Commit
         * @static
         * @param {documentation.Commit} message Commit
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Commit.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.parents = [];
            if (options.defaults) {
                object.sha = "";
                object.message = "";
                object.author = null;
                object.committer = null;
                object.timestamp = null;
                object.url = "";
            }
            if (message.sha != null && message.hasOwnProperty("sha"))
                object.sha = message.sha;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            if (message.author != null && message.hasOwnProperty("author"))
                object.author = $root.documentation.User.toObject(message.author, options);
            if (message.committer != null && message.hasOwnProperty("committer"))
                object.committer = $root.documentation.User.toObject(message.committer, options);
            if (message.timestamp != null && message.hasOwnProperty("timestamp"))
                object.timestamp = $root.google.protobuf.Timestamp.toObject(message.timestamp, options);
            if (message.url != null && message.hasOwnProperty("url"))
                object.url = message.url;
            if (message.parents && message.parents.length) {
                object.parents = [];
                for (var j = 0; j < message.parents.length; ++j)
                    object.parents[j] = message.parents[j];
            }
            return object;
        };

        /**
         * Converts this Commit to JSON.
         * @function toJSON
         * @memberof documentation.Commit
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Commit.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Commit
         * @function getTypeUrl
         * @memberof documentation.Commit
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Commit.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.Commit";
        };

        return Commit;
    })();

    /**
     * ChangeStatus enum.
     * @name documentation.ChangeStatus
     * @enum {number}
     * @property {number} ADDED=0 ADDED value
     * @property {number} MODIFIED=1 MODIFIED value
     * @property {number} DELETED=2 DELETED value
     * @property {number} RENAMED=3 RENAMED value
     */
    documentation.ChangeStatus = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "ADDED"] = 0;
        values[valuesById[1] = "MODIFIED"] = 1;
        values[valuesById[2] = "DELETED"] = 2;
        values[valuesById[3] = "RENAMED"] = 3;
        return values;
    })();

    documentation.FileChange = (function() {

        /**
         * Properties of a FileChange.
         * @memberof documentation
         * @interface IFileChange
         * @property {string|null} [filename] FileChange filename
         * @property {documentation.FileChange.ChangeStatus|null} [status] FileChange status
         * @property {string|null} [previousFilename] FileChange previousFilename
         * @property {number|null} [additions] FileChange additions
         * @property {number|null} [deletions] FileChange deletions
         * @property {string|null} [patch] FileChange patch
         */

        /**
         * Constructs a new FileChange.
         * @memberof documentation
         * @classdesc Represents a FileChange.
         * @implements IFileChange
         * @constructor
         * @param {documentation.IFileChange=} [properties] Properties to set
         */
        function FileChange(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileChange filename.
         * @member {string} filename
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.filename = "";

        /**
         * FileChange status.
         * @member {documentation.FileChange.ChangeStatus} status
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.status = 0;

        /**
         * FileChange previousFilename.
         * @member {string|null|undefined} previousFilename
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.previousFilename = null;

        /**
         * FileChange additions.
         * @member {number} additions
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.additions = 0;

        /**
         * FileChange deletions.
         * @member {number} deletions
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.deletions = 0;

        /**
         * FileChange patch.
         * @member {string} patch
         * @memberof documentation.FileChange
         * @instance
         */
        FileChange.prototype.patch = "";

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileChange.prototype, "_previousFilename", {
            get: $util.oneOfGetter($oneOfFields = ["previousFilename"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new FileChange instance using the specified properties.
         * @function create
         * @memberof documentation.FileChange
         * @static
         * @param {documentation.IFileChange=} [properties] Properties to set
         * @returns {documentation.FileChange} FileChange instance
         */
        FileChange.create = function create(properties) {
            return new FileChange(properties);
        };

        /**
         * Encodes the specified FileChange message. Does not implicitly {@link documentation.FileChange.verify|verify} messages.
         * @function encode
         * @memberof documentation.FileChange
         * @static
         * @param {documentation.IFileChange} message FileChange message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileChange.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.filename != null && Object.hasOwnProperty.call(message, "filename"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.filename);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.status);
            if (message.previousFilename != null && Object.hasOwnProperty.call(message, "previousFilename"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.previousFilename);
            if (message.additions != null && Object.hasOwnProperty.call(message, "additions"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.additions);
            if (message.deletions != null && Object.hasOwnProperty.call(message, "deletions"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.deletions);
            if (message.patch != null && Object.hasOwnProperty.call(message, "patch"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.patch);
            return writer;
        };

        /**
         * Encodes the specified FileChange message, length delimited. Does not implicitly {@link documentation.FileChange.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.FileChange
         * @static
         * @param {documentation.IFileChange} message FileChange message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileChange.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileChange message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.FileChange
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.FileChange} FileChange
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileChange.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.FileChange();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.filename = reader.string();
                        break;
                    }
                case 2: {
                        message.status = reader.int32();
                        break;
                    }
                case 3: {
                        message.previousFilename = reader.string();
                        break;
                    }
                case 4: {
                        message.additions = reader.int32();
                        break;
                    }
                case 5: {
                        message.deletions = reader.int32();
                        break;
                    }
                case 6: {
                        message.patch = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileChange message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.FileChange
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.FileChange} FileChange
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileChange.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileChange message.
         * @function verify
         * @memberof documentation.FileChange
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileChange.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.filename != null && message.hasOwnProperty("filename"))
                if (!$util.isString(message.filename))
                    return "filename: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                    break;
                }
            if (message.previousFilename != null && message.hasOwnProperty("previousFilename")) {
                properties._previousFilename = 1;
                if (!$util.isString(message.previousFilename))
                    return "previousFilename: string expected";
            }
            if (message.additions != null && message.hasOwnProperty("additions"))
                if (!$util.isInteger(message.additions))
                    return "additions: integer expected";
            if (message.deletions != null && message.hasOwnProperty("deletions"))
                if (!$util.isInteger(message.deletions))
                    return "deletions: integer expected";
            if (message.patch != null && message.hasOwnProperty("patch"))
                if (!$util.isString(message.patch))
                    return "patch: string expected";
            return null;
        };

        /**
         * Creates a FileChange message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.FileChange
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.FileChange} FileChange
         */
        FileChange.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.FileChange)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.FileChange();
            if (object.filename != null)
                message.filename = String(object.filename);
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "ADDED":
            case 0:
                message.status = 0;
                break;
            case "MODIFIED":
            case 1:
                message.status = 1;
                break;
            case "DELETED":
            case 2:
                message.status = 2;
                break;
            case "RENAMED":
            case 3:
                message.status = 3;
                break;
            }
            if (object.previousFilename != null)
                message.previousFilename = String(object.previousFilename);
            if (object.additions != null)
                message.additions = object.additions | 0;
            if (object.deletions != null)
                message.deletions = object.deletions | 0;
            if (object.patch != null)
                message.patch = String(object.patch);
            return message;
        };

        /**
         * Creates a plain object from a FileChange message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.FileChange
         * @static
         * @param {documentation.FileChange} message FileChange
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileChange.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.filename = "";
                object.status = options.enums === String ? "ADDED" : 0;
                object.additions = 0;
                object.deletions = 0;
                object.patch = "";
            }
            if (message.filename != null && message.hasOwnProperty("filename"))
                object.filename = message.filename;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.documentation.FileChange.ChangeStatus[message.status] === undefined ? message.status : $root.documentation.FileChange.ChangeStatus[message.status] : message.status;
            if (message.previousFilename != null && message.hasOwnProperty("previousFilename")) {
                object.previousFilename = message.previousFilename;
                if (options.oneofs)
                    object._previousFilename = "previousFilename";
            }
            if (message.additions != null && message.hasOwnProperty("additions"))
                object.additions = message.additions;
            if (message.deletions != null && message.hasOwnProperty("deletions"))
                object.deletions = message.deletions;
            if (message.patch != null && message.hasOwnProperty("patch"))
                object.patch = message.patch;
            return object;
        };

        /**
         * Converts this FileChange to JSON.
         * @function toJSON
         * @memberof documentation.FileChange
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileChange.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileChange
         * @function getTypeUrl
         * @memberof documentation.FileChange
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileChange.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.FileChange";
        };

        /**
         * ChangeStatus enum.
         * @name documentation.FileChange.ChangeStatus
         * @enum {number}
         * @property {number} ADDED=0 ADDED value
         * @property {number} MODIFIED=1 MODIFIED value
         * @property {number} DELETED=2 DELETED value
         * @property {number} RENAMED=3 RENAMED value
         */
        FileChange.ChangeStatus = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "ADDED"] = 0;
            values[valuesById[1] = "MODIFIED"] = 1;
            values[valuesById[2] = "DELETED"] = 2;
            values[valuesById[3] = "RENAMED"] = 3;
            return values;
        })();

        return FileChange;
    })();

    documentation.FileContent = (function() {

        /**
         * Properties of a FileContent.
         * @memberof documentation
         * @interface IFileContent
         * @property {string|null} [path] FileContent path
         * @property {string|null} [name] FileContent name
         * @property {string|null} [content] FileContent content
         * @property {string|null} [encoding] FileContent encoding
         * @property {number|Long|null} [size] FileContent size
         * @property {string|null} [sha] FileContent sha
         */

        /**
         * Constructs a new FileContent.
         * @memberof documentation
         * @classdesc Represents a FileContent.
         * @implements IFileContent
         * @constructor
         * @param {documentation.IFileContent=} [properties] Properties to set
         */
        function FileContent(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileContent path.
         * @member {string} path
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.path = "";

        /**
         * FileContent name.
         * @member {string} name
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.name = "";

        /**
         * FileContent content.
         * @member {string} content
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.content = "";

        /**
         * FileContent encoding.
         * @member {string} encoding
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.encoding = "";

        /**
         * FileContent size.
         * @member {number|Long} size
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.size = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * FileContent sha.
         * @member {string} sha
         * @memberof documentation.FileContent
         * @instance
         */
        FileContent.prototype.sha = "";

        /**
         * Creates a new FileContent instance using the specified properties.
         * @function create
         * @memberof documentation.FileContent
         * @static
         * @param {documentation.IFileContent=} [properties] Properties to set
         * @returns {documentation.FileContent} FileContent instance
         */
        FileContent.create = function create(properties) {
            return new FileContent(properties);
        };

        /**
         * Encodes the specified FileContent message. Does not implicitly {@link documentation.FileContent.verify|verify} messages.
         * @function encode
         * @memberof documentation.FileContent
         * @static
         * @param {documentation.IFileContent} message FileContent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileContent.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.name);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.content);
            if (message.encoding != null && Object.hasOwnProperty.call(message, "encoding"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.encoding);
            if (message.size != null && Object.hasOwnProperty.call(message, "size"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.size);
            if (message.sha != null && Object.hasOwnProperty.call(message, "sha"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.sha);
            return writer;
        };

        /**
         * Encodes the specified FileContent message, length delimited. Does not implicitly {@link documentation.FileContent.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.FileContent
         * @static
         * @param {documentation.IFileContent} message FileContent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileContent.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileContent message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.FileContent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.FileContent} FileContent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileContent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.FileContent();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.name = reader.string();
                        break;
                    }
                case 3: {
                        message.content = reader.string();
                        break;
                    }
                case 4: {
                        message.encoding = reader.string();
                        break;
                    }
                case 5: {
                        message.size = reader.int64();
                        break;
                    }
                case 6: {
                        message.sha = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileContent message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.FileContent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.FileContent} FileContent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileContent.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileContent message.
         * @function verify
         * @memberof documentation.FileContent
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileContent.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.encoding != null && message.hasOwnProperty("encoding"))
                if (!$util.isString(message.encoding))
                    return "encoding: string expected";
            if (message.size != null && message.hasOwnProperty("size"))
                if (!$util.isInteger(message.size) && !(message.size && $util.isInteger(message.size.low) && $util.isInteger(message.size.high)))
                    return "size: integer|Long expected";
            if (message.sha != null && message.hasOwnProperty("sha"))
                if (!$util.isString(message.sha))
                    return "sha: string expected";
            return null;
        };

        /**
         * Creates a FileContent message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.FileContent
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.FileContent} FileContent
         */
        FileContent.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.FileContent)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.FileContent();
            if (object.path != null)
                message.path = String(object.path);
            if (object.name != null)
                message.name = String(object.name);
            if (object.content != null)
                message.content = String(object.content);
            if (object.encoding != null)
                message.encoding = String(object.encoding);
            if (object.size != null)
                if ($util.Long)
                    (message.size = $util.Long.fromValue(object.size)).unsigned = false;
                else if (typeof object.size === "string")
                    message.size = parseInt(object.size, 10);
                else if (typeof object.size === "number")
                    message.size = object.size;
                else if (typeof object.size === "object")
                    message.size = new $util.LongBits(object.size.low >>> 0, object.size.high >>> 0).toNumber();
            if (object.sha != null)
                message.sha = String(object.sha);
            return message;
        };

        /**
         * Creates a plain object from a FileContent message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.FileContent
         * @static
         * @param {documentation.FileContent} message FileContent
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileContent.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.path = "";
                object.name = "";
                object.content = "";
                object.encoding = "";
                if ($util.Long) {
                    var long = new $util.Long(0, 0, false);
                    object.size = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                } else
                    object.size = options.longs === String ? "0" : 0;
                object.sha = "";
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.encoding != null && message.hasOwnProperty("encoding"))
                object.encoding = message.encoding;
            if (message.size != null && message.hasOwnProperty("size"))
                if (typeof message.size === "number")
                    object.size = options.longs === String ? String(message.size) : message.size;
                else
                    object.size = options.longs === String ? $util.Long.prototype.toString.call(message.size) : options.longs === Number ? new $util.LongBits(message.size.low >>> 0, message.size.high >>> 0).toNumber() : message.size;
            if (message.sha != null && message.hasOwnProperty("sha"))
                object.sha = message.sha;
            return object;
        };

        /**
         * Converts this FileContent to JSON.
         * @function toJSON
         * @memberof documentation.FileContent
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileContent.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileContent
         * @function getTypeUrl
         * @memberof documentation.FileContent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileContent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.FileContent";
        };

        return FileContent;
    })();

    documentation.ReadmeFile = (function() {

        /**
         * Properties of a ReadmeFile.
         * @memberof documentation
         * @interface IReadmeFile
         * @property {string|null} [path] ReadmeFile path
         * @property {string|null} [content] ReadmeFile content
         * @property {string|null} [language] ReadmeFile language
         * @property {boolean|null} [autoGenerated] ReadmeFile autoGenerated
         */

        /**
         * Constructs a new ReadmeFile.
         * @memberof documentation
         * @classdesc Represents a ReadmeFile.
         * @implements IReadmeFile
         * @constructor
         * @param {documentation.IReadmeFile=} [properties] Properties to set
         */
        function ReadmeFile(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ReadmeFile path.
         * @member {string} path
         * @memberof documentation.ReadmeFile
         * @instance
         */
        ReadmeFile.prototype.path = "";

        /**
         * ReadmeFile content.
         * @member {string} content
         * @memberof documentation.ReadmeFile
         * @instance
         */
        ReadmeFile.prototype.content = "";

        /**
         * ReadmeFile language.
         * @member {string} language
         * @memberof documentation.ReadmeFile
         * @instance
         */
        ReadmeFile.prototype.language = "";

        /**
         * ReadmeFile autoGenerated.
         * @member {boolean} autoGenerated
         * @memberof documentation.ReadmeFile
         * @instance
         */
        ReadmeFile.prototype.autoGenerated = false;

        /**
         * Creates a new ReadmeFile instance using the specified properties.
         * @function create
         * @memberof documentation.ReadmeFile
         * @static
         * @param {documentation.IReadmeFile=} [properties] Properties to set
         * @returns {documentation.ReadmeFile} ReadmeFile instance
         */
        ReadmeFile.create = function create(properties) {
            return new ReadmeFile(properties);
        };

        /**
         * Encodes the specified ReadmeFile message. Does not implicitly {@link documentation.ReadmeFile.verify|verify} messages.
         * @function encode
         * @memberof documentation.ReadmeFile
         * @static
         * @param {documentation.IReadmeFile} message ReadmeFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadmeFile.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.language);
            if (message.autoGenerated != null && Object.hasOwnProperty.call(message, "autoGenerated"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.autoGenerated);
            return writer;
        };

        /**
         * Encodes the specified ReadmeFile message, length delimited. Does not implicitly {@link documentation.ReadmeFile.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ReadmeFile
         * @static
         * @param {documentation.IReadmeFile} message ReadmeFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadmeFile.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ReadmeFile message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ReadmeFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ReadmeFile} ReadmeFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadmeFile.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ReadmeFile();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                case 3: {
                        message.language = reader.string();
                        break;
                    }
                case 4: {
                        message.autoGenerated = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ReadmeFile message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ReadmeFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ReadmeFile} ReadmeFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadmeFile.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ReadmeFile message.
         * @function verify
         * @memberof documentation.ReadmeFile
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ReadmeFile.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.language != null && message.hasOwnProperty("language"))
                if (!$util.isString(message.language))
                    return "language: string expected";
            if (message.autoGenerated != null && message.hasOwnProperty("autoGenerated"))
                if (typeof message.autoGenerated !== "boolean")
                    return "autoGenerated: boolean expected";
            return null;
        };

        /**
         * Creates a ReadmeFile message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ReadmeFile
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ReadmeFile} ReadmeFile
         */
        ReadmeFile.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.ReadmeFile)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.ReadmeFile();
            if (object.path != null)
                message.path = String(object.path);
            if (object.content != null)
                message.content = String(object.content);
            if (object.language != null)
                message.language = String(object.language);
            if (object.autoGenerated != null)
                message.autoGenerated = Boolean(object.autoGenerated);
            return message;
        };

        /**
         * Creates a plain object from a ReadmeFile message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ReadmeFile
         * @static
         * @param {documentation.ReadmeFile} message ReadmeFile
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ReadmeFile.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.path = "";
                object.content = "";
                object.language = "";
                object.autoGenerated = false;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.language != null && message.hasOwnProperty("language"))
                object.language = message.language;
            if (message.autoGenerated != null && message.hasOwnProperty("autoGenerated"))
                object.autoGenerated = message.autoGenerated;
            return object;
        };

        /**
         * Converts this ReadmeFile to JSON.
         * @function toJSON
         * @memberof documentation.ReadmeFile
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ReadmeFile.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ReadmeFile
         * @function getTypeUrl
         * @memberof documentation.ReadmeFile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ReadmeFile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ReadmeFile";
        };

        return ReadmeFile;
    })();

    documentation.PackageInfo = (function() {

        /**
         * Properties of a PackageInfo.
         * @memberof documentation
         * @interface IPackageInfo
         * @property {Object.<string,string>|null} [dependencies] PackageInfo dependencies
         * @property {Object.<string,string>|null} [devDependencies] PackageInfo devDependencies
         * @property {Array.<string>|null} [scripts] PackageInfo scripts
         * @property {string|null} [name] PackageInfo name
         * @property {string|null} [version] PackageInfo version
         * @property {string|null} [description] PackageInfo description
         * @property {string|null} [main] PackageInfo main
         * @property {string|null} [license] PackageInfo license
         * @property {Array.<string>|null} [keywords] PackageInfo keywords
         */

        /**
         * Constructs a new PackageInfo.
         * @memberof documentation
         * @classdesc Represents a PackageInfo.
         * @implements IPackageInfo
         * @constructor
         * @param {documentation.IPackageInfo=} [properties] Properties to set
         */
        function PackageInfo(properties) {
            this.dependencies = {};
            this.devDependencies = {};
            this.scripts = [];
            this.keywords = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PackageInfo dependencies.
         * @member {Object.<string,string>} dependencies
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.dependencies = $util.emptyObject;

        /**
         * PackageInfo devDependencies.
         * @member {Object.<string,string>} devDependencies
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.devDependencies = $util.emptyObject;

        /**
         * PackageInfo scripts.
         * @member {Array.<string>} scripts
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.scripts = $util.emptyArray;

        /**
         * PackageInfo name.
         * @member {string} name
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.name = "";

        /**
         * PackageInfo version.
         * @member {string} version
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.version = "";

        /**
         * PackageInfo description.
         * @member {string} description
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.description = "";

        /**
         * PackageInfo main.
         * @member {string} main
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.main = "";

        /**
         * PackageInfo license.
         * @member {string} license
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.license = "";

        /**
         * PackageInfo keywords.
         * @member {Array.<string>} keywords
         * @memberof documentation.PackageInfo
         * @instance
         */
        PackageInfo.prototype.keywords = $util.emptyArray;

        /**
         * Creates a new PackageInfo instance using the specified properties.
         * @function create
         * @memberof documentation.PackageInfo
         * @static
         * @param {documentation.IPackageInfo=} [properties] Properties to set
         * @returns {documentation.PackageInfo} PackageInfo instance
         */
        PackageInfo.create = function create(properties) {
            return new PackageInfo(properties);
        };

        /**
         * Encodes the specified PackageInfo message. Does not implicitly {@link documentation.PackageInfo.verify|verify} messages.
         * @function encode
         * @memberof documentation.PackageInfo
         * @static
         * @param {documentation.IPackageInfo} message PackageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PackageInfo.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.dependencies != null && Object.hasOwnProperty.call(message, "dependencies"))
                for (var keys = Object.keys(message.dependencies), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 1, wireType 2 =*/10).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.dependencies[keys[i]]).ldelim();
            if (message.devDependencies != null && Object.hasOwnProperty.call(message, "devDependencies"))
                for (var keys = Object.keys(message.devDependencies), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 2, wireType 2 =*/18).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.devDependencies[keys[i]]).ldelim();
            if (message.scripts != null && message.scripts.length)
                for (var i = 0; i < message.scripts.length; ++i)
                    writer.uint32(/* id 3, wireType 2 =*/26).string(message.scripts[i]);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
            if (message.version != null && Object.hasOwnProperty.call(message, "version"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.version);
            if (message.description != null && Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.description);
            if (message.main != null && Object.hasOwnProperty.call(message, "main"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.main);
            if (message.license != null && Object.hasOwnProperty.call(message, "license"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.license);
            if (message.keywords != null && message.keywords.length)
                for (var i = 0; i < message.keywords.length; ++i)
                    writer.uint32(/* id 9, wireType 2 =*/74).string(message.keywords[i]);
            return writer;
        };

        /**
         * Encodes the specified PackageInfo message, length delimited. Does not implicitly {@link documentation.PackageInfo.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.PackageInfo
         * @static
         * @param {documentation.IPackageInfo} message PackageInfo message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PackageInfo.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PackageInfo message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.PackageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.PackageInfo} PackageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PackageInfo.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.PackageInfo(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        if (message.dependencies === $util.emptyObject)
                            message.dependencies = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.dependencies, key);
                        message.dependencies[key] = value;
                        break;
                    }
                case 2: {
                        if (message.devDependencies === $util.emptyObject)
                            message.devDependencies = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.devDependencies, key);
                        message.devDependencies[key] = value;
                        break;
                    }
                case 3: {
                        if (!(message.scripts && message.scripts.length))
                            message.scripts = [];
                        message.scripts.push(reader.string());
                        break;
                    }
                case 4: {
                        message.name = reader.string();
                        break;
                    }
                case 5: {
                        message.version = reader.string();
                        break;
                    }
                case 6: {
                        message.description = reader.string();
                        break;
                    }
                case 7: {
                        message.main = reader.string();
                        break;
                    }
                case 8: {
                        message.license = reader.string();
                        break;
                    }
                case 9: {
                        if (!(message.keywords && message.keywords.length))
                            message.keywords = [];
                        message.keywords.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PackageInfo message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.PackageInfo
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.PackageInfo} PackageInfo
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PackageInfo.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PackageInfo message.
         * @function verify
         * @memberof documentation.PackageInfo
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PackageInfo.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.dependencies != null && message.hasOwnProperty("dependencies")) {
                if (!$util.isObject(message.dependencies))
                    return "dependencies: object expected";
                var key = Object.keys(message.dependencies);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.dependencies[key[i]]))
                        return "dependencies: string{k:string} expected";
            }
            if (message.devDependencies != null && message.hasOwnProperty("devDependencies")) {
                if (!$util.isObject(message.devDependencies))
                    return "devDependencies: object expected";
                var key = Object.keys(message.devDependencies);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.devDependencies[key[i]]))
                        return "devDependencies: string{k:string} expected";
            }
            if (message.scripts != null && message.hasOwnProperty("scripts")) {
                if (!Array.isArray(message.scripts))
                    return "scripts: array expected";
                for (var i = 0; i < message.scripts.length; ++i)
                    if (!$util.isString(message.scripts[i]))
                        return "scripts: string[] expected";
            }
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.version != null && message.hasOwnProperty("version"))
                if (!$util.isString(message.version))
                    return "version: string expected";
            if (message.description != null && message.hasOwnProperty("description"))
                if (!$util.isString(message.description))
                    return "description: string expected";
            if (message.main != null && message.hasOwnProperty("main"))
                if (!$util.isString(message.main))
                    return "main: string expected";
            if (message.license != null && message.hasOwnProperty("license"))
                if (!$util.isString(message.license))
                    return "license: string expected";
            if (message.keywords != null && message.hasOwnProperty("keywords")) {
                if (!Array.isArray(message.keywords))
                    return "keywords: array expected";
                for (var i = 0; i < message.keywords.length; ++i)
                    if (!$util.isString(message.keywords[i]))
                        return "keywords: string[] expected";
            }
            return null;
        };

        /**
         * Creates a PackageInfo message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.PackageInfo
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.PackageInfo} PackageInfo
         */
        PackageInfo.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.PackageInfo)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.PackageInfo();
            if (object.dependencies) {
                if (typeof object.dependencies !== "object")
                    throw TypeError(".documentation.PackageInfo.dependencies: object expected");
                message.dependencies = {};
                for (var keys = Object.keys(object.dependencies), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.dependencies, keys[i]);
                    message.dependencies[keys[i]] = String(object.dependencies[keys[i]]);
                }
            }
            if (object.devDependencies) {
                if (typeof object.devDependencies !== "object")
                    throw TypeError(".documentation.PackageInfo.devDependencies: object expected");
                message.devDependencies = {};
                for (var keys = Object.keys(object.devDependencies), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.devDependencies, keys[i]);
                    message.devDependencies[keys[i]] = String(object.devDependencies[keys[i]]);
                }
            }
            if (object.scripts) {
                if (!Array.isArray(object.scripts))
                    throw TypeError(".documentation.PackageInfo.scripts: array expected");
                message.scripts = [];
                for (var i = 0; i < object.scripts.length; ++i)
                    message.scripts[i] = String(object.scripts[i]);
            }
            if (object.name != null)
                message.name = String(object.name);
            if (object.version != null)
                message.version = String(object.version);
            if (object.description != null)
                message.description = String(object.description);
            if (object.main != null)
                message.main = String(object.main);
            if (object.license != null)
                message.license = String(object.license);
            if (object.keywords) {
                if (!Array.isArray(object.keywords))
                    throw TypeError(".documentation.PackageInfo.keywords: array expected");
                message.keywords = [];
                for (var i = 0; i < object.keywords.length; ++i)
                    message.keywords[i] = String(object.keywords[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a PackageInfo message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.PackageInfo
         * @static
         * @param {documentation.PackageInfo} message PackageInfo
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PackageInfo.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.scripts = [];
                object.keywords = [];
            }
            if (options.objects || options.defaults) {
                object.dependencies = {};
                object.devDependencies = {};
            }
            if (options.defaults) {
                object.name = "";
                object.version = "";
                object.description = "";
                object.main = "";
                object.license = "";
            }
            var keys2;
            if (message.dependencies && (keys2 = Object.keys(message.dependencies)).length) {
                object.dependencies = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.dependencies, keys2[j]);
                    object.dependencies[keys2[j]] = message.dependencies[keys2[j]];
                }
            }
            if (message.devDependencies && (keys2 = Object.keys(message.devDependencies)).length) {
                object.devDependencies = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.devDependencies, keys2[j]);
                    object.devDependencies[keys2[j]] = message.devDependencies[keys2[j]];
                }
            }
            if (message.scripts && message.scripts.length) {
                object.scripts = [];
                for (var j = 0; j < message.scripts.length; ++j)
                    object.scripts[j] = message.scripts[j];
            }
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.version != null && message.hasOwnProperty("version"))
                object.version = message.version;
            if (message.description != null && message.hasOwnProperty("description"))
                object.description = message.description;
            if (message.main != null && message.hasOwnProperty("main"))
                object.main = message.main;
            if (message.license != null && message.hasOwnProperty("license"))
                object.license = message.license;
            if (message.keywords && message.keywords.length) {
                object.keywords = [];
                for (var j = 0; j < message.keywords.length; ++j)
                    object.keywords[j] = message.keywords[j];
            }
            return object;
        };

        /**
         * Converts this PackageInfo to JSON.
         * @function toJSON
         * @memberof documentation.PackageInfo
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PackageInfo.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PackageInfo
         * @function getTypeUrl
         * @memberof documentation.PackageInfo
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PackageInfo.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.PackageInfo";
        };

        return PackageInfo;
    })();

    documentation.FileStructure = (function() {

        /**
         * Properties of a FileStructure.
         * @memberof documentation
         * @interface IFileStructure
         * @property {string|null} [path] FileStructure path
         * @property {documentation.FileStructure.FileType|null} [type] FileStructure type
         * @property {number|Long|null} [size] FileStructure size
         * @property {string|null} [sha] FileStructure sha
         * @property {string|null} [language] FileStructure language
         * @property {Array.<documentation.IFileStructure>|null} [children] FileStructure children
         */

        /**
         * Constructs a new FileStructure.
         * @memberof documentation
         * @classdesc Represents a FileStructure.
         * @implements IFileStructure
         * @constructor
         * @param {documentation.IFileStructure=} [properties] Properties to set
         */
        function FileStructure(properties) {
            this.children = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileStructure path.
         * @member {string} path
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.path = "";

        /**
         * FileStructure type.
         * @member {documentation.FileStructure.FileType} type
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.type = 0;

        /**
         * FileStructure size.
         * @member {number|Long|null|undefined} size
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.size = null;

        /**
         * FileStructure sha.
         * @member {string|null|undefined} sha
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.sha = null;

        /**
         * FileStructure language.
         * @member {string|null|undefined} language
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.language = null;

        /**
         * FileStructure children.
         * @member {Array.<documentation.IFileStructure>} children
         * @memberof documentation.FileStructure
         * @instance
         */
        FileStructure.prototype.children = $util.emptyArray;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileStructure.prototype, "_size", {
            get: $util.oneOfGetter($oneOfFields = ["size"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileStructure.prototype, "_sha", {
            get: $util.oneOfGetter($oneOfFields = ["sha"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileStructure.prototype, "_language", {
            get: $util.oneOfGetter($oneOfFields = ["language"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new FileStructure instance using the specified properties.
         * @function create
         * @memberof documentation.FileStructure
         * @static
         * @param {documentation.IFileStructure=} [properties] Properties to set
         * @returns {documentation.FileStructure} FileStructure instance
         */
        FileStructure.create = function create(properties) {
            return new FileStructure(properties);
        };

        /**
         * Encodes the specified FileStructure message. Does not implicitly {@link documentation.FileStructure.verify|verify} messages.
         * @function encode
         * @memberof documentation.FileStructure
         * @static
         * @param {documentation.IFileStructure} message FileStructure message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileStructure.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.type != null && Object.hasOwnProperty.call(message, "type"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.type);
            if (message.size != null && Object.hasOwnProperty.call(message, "size"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.size);
            if (message.sha != null && Object.hasOwnProperty.call(message, "sha"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.sha);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.language);
            if (message.children != null && message.children.length)
                for (var i = 0; i < message.children.length; ++i)
                    $root.documentation.FileStructure.encode(message.children[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified FileStructure message, length delimited. Does not implicitly {@link documentation.FileStructure.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.FileStructure
         * @static
         * @param {documentation.IFileStructure} message FileStructure message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileStructure.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileStructure message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.FileStructure
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.FileStructure} FileStructure
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileStructure.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.FileStructure();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.type = reader.int32();
                        break;
                    }
                case 3: {
                        message.size = reader.int64();
                        break;
                    }
                case 4: {
                        message.sha = reader.string();
                        break;
                    }
                case 5: {
                        message.language = reader.string();
                        break;
                    }
                case 6: {
                        if (!(message.children && message.children.length))
                            message.children = [];
                        message.children.push($root.documentation.FileStructure.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileStructure message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.FileStructure
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.FileStructure} FileStructure
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileStructure.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileStructure message.
         * @function verify
         * @memberof documentation.FileStructure
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileStructure.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.type != null && message.hasOwnProperty("type"))
                switch (message.type) {
                default:
                    return "type: enum value expected";
                case 0:
                case 1:
                case 2:
                    break;
                }
            if (message.size != null && message.hasOwnProperty("size")) {
                properties._size = 1;
                if (!$util.isInteger(message.size) && !(message.size && $util.isInteger(message.size.low) && $util.isInteger(message.size.high)))
                    return "size: integer|Long expected";
            }
            if (message.sha != null && message.hasOwnProperty("sha")) {
                properties._sha = 1;
                if (!$util.isString(message.sha))
                    return "sha: string expected";
            }
            if (message.language != null && message.hasOwnProperty("language")) {
                properties._language = 1;
                if (!$util.isString(message.language))
                    return "language: string expected";
            }
            if (message.children != null && message.hasOwnProperty("children")) {
                if (!Array.isArray(message.children))
                    return "children: array expected";
                for (var i = 0; i < message.children.length; ++i) {
                    var error = $root.documentation.FileStructure.verify(message.children[i], long + 1);
                    if (error)
                        return "children." + error;
                }
            }
            return null;
        };

        /**
         * Creates a FileStructure message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.FileStructure
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.FileStructure} FileStructure
         */
        FileStructure.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.FileStructure)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.FileStructure();
            if (object.path != null)
                message.path = String(object.path);
            switch (object.type) {
            default:
                if (typeof object.type === "number") {
                    message.type = object.type;
                    break;
                }
                break;
            case "DIRECTORY":
            case 0:
                message.type = 0;
                break;
            case "FILE":
            case 1:
                message.type = 1;
                break;
            case "SYMLINK":
            case 2:
                message.type = 2;
                break;
            }
            if (object.size != null)
                if ($util.Long)
                    (message.size = $util.Long.fromValue(object.size)).unsigned = false;
                else if (typeof object.size === "string")
                    message.size = parseInt(object.size, 10);
                else if (typeof object.size === "number")
                    message.size = object.size;
                else if (typeof object.size === "object")
                    message.size = new $util.LongBits(object.size.low >>> 0, object.size.high >>> 0).toNumber();
            if (object.sha != null)
                message.sha = String(object.sha);
            if (object.language != null)
                message.language = String(object.language);
            if (object.children) {
                if (!Array.isArray(object.children))
                    throw TypeError(".documentation.FileStructure.children: array expected");
                message.children = [];
                for (var i = 0; i < object.children.length; ++i) {
                    if (typeof object.children[i] !== "object")
                        throw TypeError(".documentation.FileStructure.children: object expected");
                    message.children[i] = $root.documentation.FileStructure.fromObject(object.children[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a FileStructure message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.FileStructure
         * @static
         * @param {documentation.FileStructure} message FileStructure
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileStructure.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.children = [];
            if (options.defaults) {
                object.path = "";
                object.type = options.enums === String ? "DIRECTORY" : 0;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.type != null && message.hasOwnProperty("type"))
                object.type = options.enums === String ? $root.documentation.FileStructure.FileType[message.type] === undefined ? message.type : $root.documentation.FileStructure.FileType[message.type] : message.type;
            if (message.size != null && message.hasOwnProperty("size")) {
                if (typeof message.size === "number")
                    object.size = options.longs === String ? String(message.size) : message.size;
                else
                    object.size = options.longs === String ? $util.Long.prototype.toString.call(message.size) : options.longs === Number ? new $util.LongBits(message.size.low >>> 0, message.size.high >>> 0).toNumber() : message.size;
                if (options.oneofs)
                    object._size = "size";
            }
            if (message.sha != null && message.hasOwnProperty("sha")) {
                object.sha = message.sha;
                if (options.oneofs)
                    object._sha = "sha";
            }
            if (message.language != null && message.hasOwnProperty("language")) {
                object.language = message.language;
                if (options.oneofs)
                    object._language = "language";
            }
            if (message.children && message.children.length) {
                object.children = [];
                for (var j = 0; j < message.children.length; ++j)
                    object.children[j] = $root.documentation.FileStructure.toObject(message.children[j], options);
            }
            return object;
        };

        /**
         * Converts this FileStructure to JSON.
         * @function toJSON
         * @memberof documentation.FileStructure
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileStructure.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileStructure
         * @function getTypeUrl
         * @memberof documentation.FileStructure
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileStructure.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.FileStructure";
        };

        /**
         * FileType enum.
         * @name documentation.FileStructure.FileType
         * @enum {number}
         * @property {number} DIRECTORY=0 DIRECTORY value
         * @property {number} FILE=1 FILE value
         * @property {number} SYMLINK=2 SYMLINK value
         */
        FileStructure.FileType = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "DIRECTORY"] = 0;
            values[valuesById[1] = "FILE"] = 1;
            values[valuesById[2] = "SYMLINK"] = 2;
            return values;
        })();

        return FileStructure;
    })();

    /**
     * OutputFormat enum.
     * @name documentation.OutputFormat
     * @enum {number}
     * @property {number} MARKDOWN=0 MARKDOWN value
     * @property {number} ASCIIDOC=1 ASCIIDOC value
     * @property {number} RESTRUCTURED_TEXT=2 RESTRUCTURED_TEXT value
     * @property {number} HTML=3 HTML value
     * @property {number} PDF=4 PDF value
     * @property {number} MERMAID=5 MERMAID value
     * @property {number} PLANTUML=6 PLANTUML value
     * @property {number} YAML=7 YAML value
     * @property {number} CODE=8 CODE value
     */
    documentation.OutputFormat = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "MARKDOWN"] = 0;
        values[valuesById[1] = "ASCIIDOC"] = 1;
        values[valuesById[2] = "RESTRUCTURED_TEXT"] = 2;
        values[valuesById[3] = "HTML"] = 3;
        values[valuesById[4] = "PDF"] = 4;
        values[valuesById[5] = "MERMAID"] = 5;
        values[valuesById[6] = "PLANTUML"] = 6;
        values[valuesById[7] = "YAML"] = 7;
        values[valuesById[8] = "CODE"] = 8;
        return values;
    })();

    /**
     * DocumentationType enum.
     * @name documentation.DocumentationType
     * @enum {number}
     * @property {number} README=0 README value
     * @property {number} API_REFERENCE=1 API_REFERENCE value
     * @property {number} DIAGRAM=2 DIAGRAM value
     * @property {number} CHANGELOG=3 CHANGELOG value
     * @property {number} CODE_FILE=4 CODE_FILE value
     */
    documentation.DocumentationType = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "README"] = 0;
        values[valuesById[1] = "API_REFERENCE"] = 1;
        values[valuesById[2] = "DIAGRAM"] = 2;
        values[valuesById[3] = "CHANGELOG"] = 3;
        values[valuesById[4] = "CODE_FILE"] = 4;
        return values;
    })();

    /**
     * TaskType enum.
     * @name documentation.TaskType
     * @enum {number}
     * @property {number} UNKNOWN_TASK=0 UNKNOWN_TASK value
     * @property {number} INITIALIZE=1 INITIALIZE value
     * @property {number} UPDATE=2 UPDATE value
     * @property {number} REGENERATE=3 REGENERATE value
     * @property {number} VALIDATE=4 VALIDATE value
     * @property {number} REPARSE=5 REPARSE value
     * @property {number} DELETE=6 DELETE value
     */
    documentation.TaskType = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "UNKNOWN_TASK"] = 0;
        values[valuesById[1] = "INITIALIZE"] = 1;
        values[valuesById[2] = "UPDATE"] = 2;
        values[valuesById[3] = "REGENERATE"] = 3;
        values[valuesById[4] = "VALIDATE"] = 4;
        values[valuesById[5] = "REPARSE"] = 5;
        values[valuesById[6] = "DELETE"] = 6;
        return values;
    })();

    documentation.TaskMetadata = (function() {

        /**
         * Properties of a TaskMetadata.
         * @memberof documentation
         * @interface ITaskMetadata
         * @property {string|null} [taskId] TaskMetadata taskId
         * @property {string|null} [correlationId] TaskMetadata correlationId
         * @property {documentation.TaskType|null} [taskType] TaskMetadata taskType
         * @property {string|null} [sourceService] TaskMetadata sourceService
         * @property {google.protobuf.ITimestamp|null} [createdAt] TaskMetadata createdAt
         * @property {google.protobuf.ITimestamp|null} [scheduledFor] TaskMetadata scheduledFor
         * @property {number|null} [priority] TaskMetadata priority
         * @property {Object.<string,string>|null} [labels] TaskMetadata labels
         */

        /**
         * Constructs a new TaskMetadata.
         * @memberof documentation
         * @classdesc Represents a TaskMetadata.
         * @implements ITaskMetadata
         * @constructor
         * @param {documentation.ITaskMetadata=} [properties] Properties to set
         */
        function TaskMetadata(properties) {
            this.labels = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskMetadata taskId.
         * @member {string} taskId
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.taskId = "";

        /**
         * TaskMetadata correlationId.
         * @member {string} correlationId
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.correlationId = "";

        /**
         * TaskMetadata taskType.
         * @member {documentation.TaskType} taskType
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.taskType = 0;

        /**
         * TaskMetadata sourceService.
         * @member {string} sourceService
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.sourceService = "";

        /**
         * TaskMetadata createdAt.
         * @member {google.protobuf.ITimestamp|null|undefined} createdAt
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.createdAt = null;

        /**
         * TaskMetadata scheduledFor.
         * @member {google.protobuf.ITimestamp|null|undefined} scheduledFor
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.scheduledFor = null;

        /**
         * TaskMetadata priority.
         * @member {number} priority
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.priority = 0;

        /**
         * TaskMetadata labels.
         * @member {Object.<string,string>} labels
         * @memberof documentation.TaskMetadata
         * @instance
         */
        TaskMetadata.prototype.labels = $util.emptyObject;

        /**
         * Creates a new TaskMetadata instance using the specified properties.
         * @function create
         * @memberof documentation.TaskMetadata
         * @static
         * @param {documentation.ITaskMetadata=} [properties] Properties to set
         * @returns {documentation.TaskMetadata} TaskMetadata instance
         */
        TaskMetadata.create = function create(properties) {
            return new TaskMetadata(properties);
        };

        /**
         * Encodes the specified TaskMetadata message. Does not implicitly {@link documentation.TaskMetadata.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskMetadata
         * @static
         * @param {documentation.ITaskMetadata} message TaskMetadata message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskMetadata.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            if (message.correlationId != null && Object.hasOwnProperty.call(message, "correlationId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.correlationId);
            if (message.taskType != null && Object.hasOwnProperty.call(message, "taskType"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.taskType);
            if (message.sourceService != null && Object.hasOwnProperty.call(message, "sourceService"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.sourceService);
            if (message.createdAt != null && Object.hasOwnProperty.call(message, "createdAt"))
                $root.google.protobuf.Timestamp.encode(message.createdAt, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.scheduledFor != null && Object.hasOwnProperty.call(message, "scheduledFor"))
                $root.google.protobuf.Timestamp.encode(message.scheduledFor, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.priority != null && Object.hasOwnProperty.call(message, "priority"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.priority);
            if (message.labels != null && Object.hasOwnProperty.call(message, "labels"))
                for (var keys = Object.keys(message.labels), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 8, wireType 2 =*/66).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.labels[keys[i]]).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TaskMetadata message, length delimited. Does not implicitly {@link documentation.TaskMetadata.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskMetadata
         * @static
         * @param {documentation.ITaskMetadata} message TaskMetadata message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskMetadata.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskMetadata message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskMetadata
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskMetadata} TaskMetadata
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskMetadata.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskMetadata(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                case 2: {
                        message.correlationId = reader.string();
                        break;
                    }
                case 3: {
                        message.taskType = reader.int32();
                        break;
                    }
                case 4: {
                        message.sourceService = reader.string();
                        break;
                    }
                case 5: {
                        message.createdAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.scheduledFor = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.priority = reader.int32();
                        break;
                    }
                case 8: {
                        if (message.labels === $util.emptyObject)
                            message.labels = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.labels, key);
                        message.labels[key] = value;
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskMetadata message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskMetadata
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskMetadata} TaskMetadata
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskMetadata.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskMetadata message.
         * @function verify
         * @memberof documentation.TaskMetadata
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskMetadata.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            if (message.correlationId != null && message.hasOwnProperty("correlationId"))
                if (!$util.isString(message.correlationId))
                    return "correlationId: string expected";
            if (message.taskType != null && message.hasOwnProperty("taskType"))
                switch (message.taskType) {
                default:
                    return "taskType: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                    break;
                }
            if (message.sourceService != null && message.hasOwnProperty("sourceService"))
                if (!$util.isString(message.sourceService))
                    return "sourceService: string expected";
            if (message.createdAt != null && message.hasOwnProperty("createdAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.createdAt, long + 1);
                if (error)
                    return "createdAt." + error;
            }
            if (message.scheduledFor != null && message.hasOwnProperty("scheduledFor")) {
                var error = $root.google.protobuf.Timestamp.verify(message.scheduledFor, long + 1);
                if (error)
                    return "scheduledFor." + error;
            }
            if (message.priority != null && message.hasOwnProperty("priority"))
                if (!$util.isInteger(message.priority))
                    return "priority: integer expected";
            if (message.labels != null && message.hasOwnProperty("labels")) {
                if (!$util.isObject(message.labels))
                    return "labels: object expected";
                var key = Object.keys(message.labels);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.labels[key[i]]))
                        return "labels: string{k:string} expected";
            }
            return null;
        };

        /**
         * Creates a TaskMetadata message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskMetadata
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskMetadata} TaskMetadata
         */
        TaskMetadata.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.TaskMetadata)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.TaskMetadata();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            if (object.correlationId != null)
                message.correlationId = String(object.correlationId);
            switch (object.taskType) {
            default:
                if (typeof object.taskType === "number") {
                    message.taskType = object.taskType;
                    break;
                }
                break;
            case "UNKNOWN_TASK":
            case 0:
                message.taskType = 0;
                break;
            case "INITIALIZE":
            case 1:
                message.taskType = 1;
                break;
            case "UPDATE":
            case 2:
                message.taskType = 2;
                break;
            case "REGENERATE":
            case 3:
                message.taskType = 3;
                break;
            case "VALIDATE":
            case 4:
                message.taskType = 4;
                break;
            case "REPARSE":
            case 5:
                message.taskType = 5;
                break;
            case "DELETE":
            case 6:
                message.taskType = 6;
                break;
            }
            if (object.sourceService != null)
                message.sourceService = String(object.sourceService);
            if (object.createdAt != null) {
                if (typeof object.createdAt !== "object")
                    throw TypeError(".documentation.TaskMetadata.createdAt: object expected");
                message.createdAt = $root.google.protobuf.Timestamp.fromObject(object.createdAt, long + 1);
            }
            if (object.scheduledFor != null) {
                if (typeof object.scheduledFor !== "object")
                    throw TypeError(".documentation.TaskMetadata.scheduledFor: object expected");
                message.scheduledFor = $root.google.protobuf.Timestamp.fromObject(object.scheduledFor, long + 1);
            }
            if (object.priority != null)
                message.priority = object.priority | 0;
            if (object.labels) {
                if (typeof object.labels !== "object")
                    throw TypeError(".documentation.TaskMetadata.labels: object expected");
                message.labels = {};
                for (var keys = Object.keys(object.labels), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.labels, keys[i]);
                    message.labels[keys[i]] = String(object.labels[keys[i]]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a TaskMetadata message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskMetadata
         * @static
         * @param {documentation.TaskMetadata} message TaskMetadata
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskMetadata.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.objects || options.defaults)
                object.labels = {};
            if (options.defaults) {
                object.taskId = "";
                object.correlationId = "";
                object.taskType = options.enums === String ? "UNKNOWN_TASK" : 0;
                object.sourceService = "";
                object.createdAt = null;
                object.scheduledFor = null;
                object.priority = 0;
            }
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            if (message.correlationId != null && message.hasOwnProperty("correlationId"))
                object.correlationId = message.correlationId;
            if (message.taskType != null && message.hasOwnProperty("taskType"))
                object.taskType = options.enums === String ? $root.documentation.TaskType[message.taskType] === undefined ? message.taskType : $root.documentation.TaskType[message.taskType] : message.taskType;
            if (message.sourceService != null && message.hasOwnProperty("sourceService"))
                object.sourceService = message.sourceService;
            if (message.createdAt != null && message.hasOwnProperty("createdAt"))
                object.createdAt = $root.google.protobuf.Timestamp.toObject(message.createdAt, options);
            if (message.scheduledFor != null && message.hasOwnProperty("scheduledFor"))
                object.scheduledFor = $root.google.protobuf.Timestamp.toObject(message.scheduledFor, options);
            if (message.priority != null && message.hasOwnProperty("priority"))
                object.priority = message.priority;
            var keys2;
            if (message.labels && (keys2 = Object.keys(message.labels)).length) {
                object.labels = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.labels, keys2[j]);
                    object.labels[keys2[j]] = message.labels[keys2[j]];
                }
            }
            return object;
        };

        /**
         * Converts this TaskMetadata to JSON.
         * @function toJSON
         * @memberof documentation.TaskMetadata
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskMetadata.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskMetadata
         * @function getTypeUrl
         * @memberof documentation.TaskMetadata
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskMetadata.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskMetadata";
        };

        return TaskMetadata;
    })();

    documentation.InitializeTask = (function() {

        /**
         * Properties of an InitializeTask.
         * @memberof documentation
         * @interface IInitializeTask
         * @property {documentation.ITaskMetadata|null} [metadata] InitializeTask metadata
         * @property {documentation.IInstallation|null} [installation] InitializeTask installation
         * @property {documentation.IRepository|null} [repository] InitializeTask repository
         * @property {Array.<documentation.IFileStructure>|null} [structure] InitializeTask structure
         * @property {Array.<documentation.IFileContent>|null} [keyFiles] InitializeTask keyFiles
         * @property {Array.<documentation.IFileContent>|null} [sampleFiles] InitializeTask sampleFiles
         * @property {documentation.IPackageInfo|null} [packageInfo] InitializeTask packageInfo
         * @property {string|null} [configId] InitializeTask configId
         */

        /**
         * Constructs a new InitializeTask.
         * @memberof documentation
         * @classdesc Represents an InitializeTask.
         * @implements IInitializeTask
         * @constructor
         * @param {documentation.IInitializeTask=} [properties] Properties to set
         */
        function InitializeTask(properties) {
            this.structure = [];
            this.keyFiles = [];
            this.sampleFiles = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InitializeTask metadata.
         * @member {documentation.ITaskMetadata|null|undefined} metadata
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.metadata = null;

        /**
         * InitializeTask installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.installation = null;

        /**
         * InitializeTask repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.repository = null;

        /**
         * InitializeTask structure.
         * @member {Array.<documentation.IFileStructure>} structure
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.structure = $util.emptyArray;

        /**
         * InitializeTask keyFiles.
         * @member {Array.<documentation.IFileContent>} keyFiles
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.keyFiles = $util.emptyArray;

        /**
         * InitializeTask sampleFiles.
         * @member {Array.<documentation.IFileContent>} sampleFiles
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.sampleFiles = $util.emptyArray;

        /**
         * InitializeTask packageInfo.
         * @member {documentation.IPackageInfo|null|undefined} packageInfo
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.packageInfo = null;

        /**
         * InitializeTask configId.
         * @member {string|null|undefined} configId
         * @memberof documentation.InitializeTask
         * @instance
         */
        InitializeTask.prototype.configId = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(InitializeTask.prototype, "_configId", {
            get: $util.oneOfGetter($oneOfFields = ["configId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new InitializeTask instance using the specified properties.
         * @function create
         * @memberof documentation.InitializeTask
         * @static
         * @param {documentation.IInitializeTask=} [properties] Properties to set
         * @returns {documentation.InitializeTask} InitializeTask instance
         */
        InitializeTask.create = function create(properties) {
            return new InitializeTask(properties);
        };

        /**
         * Encodes the specified InitializeTask message. Does not implicitly {@link documentation.InitializeTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.InitializeTask
         * @static
         * @param {documentation.IInitializeTask} message InitializeTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                $root.documentation.TaskMetadata.encode(message.metadata, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.structure != null && message.structure.length)
                for (var i = 0; i < message.structure.length; ++i)
                    $root.documentation.FileStructure.encode(message.structure[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.keyFiles != null && message.keyFiles.length)
                for (var i = 0; i < message.keyFiles.length; ++i)
                    $root.documentation.FileContent.encode(message.keyFiles[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.sampleFiles != null && message.sampleFiles.length)
                for (var i = 0; i < message.sampleFiles.length; ++i)
                    $root.documentation.FileContent.encode(message.sampleFiles[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.packageInfo != null && Object.hasOwnProperty.call(message, "packageInfo"))
                $root.documentation.PackageInfo.encode(message.packageInfo, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.configId != null && Object.hasOwnProperty.call(message, "configId"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.configId);
            return writer;
        };

        /**
         * Encodes the specified InitializeTask message, length delimited. Does not implicitly {@link documentation.InitializeTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InitializeTask
         * @static
         * @param {documentation.IInitializeTask} message InitializeTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InitializeTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InitializeTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InitializeTask} InitializeTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeTask.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InitializeTask();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.metadata = $root.documentation.TaskMetadata.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        if (!(message.structure && message.structure.length))
                            message.structure = [];
                        message.structure.push($root.documentation.FileStructure.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 5: {
                        if (!(message.keyFiles && message.keyFiles.length))
                            message.keyFiles = [];
                        message.keyFiles.push($root.documentation.FileContent.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 6: {
                        if (!(message.sampleFiles && message.sampleFiles.length))
                            message.sampleFiles = [];
                        message.sampleFiles.push($root.documentation.FileContent.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 7: {
                        message.packageInfo = $root.documentation.PackageInfo.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 8: {
                        message.configId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InitializeTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InitializeTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InitializeTask} InitializeTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InitializeTask message.
         * @function verify
         * @memberof documentation.InitializeTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InitializeTask.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                var error = $root.documentation.TaskMetadata.verify(message.metadata, long + 1);
                if (error)
                    return "metadata." + error;
            }
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation, long + 1);
                if (error)
                    return "installation." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository, long + 1);
                if (error)
                    return "repository." + error;
            }
            if (message.structure != null && message.hasOwnProperty("structure")) {
                if (!Array.isArray(message.structure))
                    return "structure: array expected";
                for (var i = 0; i < message.structure.length; ++i) {
                    var error = $root.documentation.FileStructure.verify(message.structure[i], long + 1);
                    if (error)
                        return "structure." + error;
                }
            }
            if (message.keyFiles != null && message.hasOwnProperty("keyFiles")) {
                if (!Array.isArray(message.keyFiles))
                    return "keyFiles: array expected";
                for (var i = 0; i < message.keyFiles.length; ++i) {
                    var error = $root.documentation.FileContent.verify(message.keyFiles[i], long + 1);
                    if (error)
                        return "keyFiles." + error;
                }
            }
            if (message.sampleFiles != null && message.hasOwnProperty("sampleFiles")) {
                if (!Array.isArray(message.sampleFiles))
                    return "sampleFiles: array expected";
                for (var i = 0; i < message.sampleFiles.length; ++i) {
                    var error = $root.documentation.FileContent.verify(message.sampleFiles[i], long + 1);
                    if (error)
                        return "sampleFiles." + error;
                }
            }
            if (message.packageInfo != null && message.hasOwnProperty("packageInfo")) {
                var error = $root.documentation.PackageInfo.verify(message.packageInfo, long + 1);
                if (error)
                    return "packageInfo." + error;
            }
            if (message.configId != null && message.hasOwnProperty("configId")) {
                properties._configId = 1;
                if (!$util.isString(message.configId))
                    return "configId: string expected";
            }
            return null;
        };

        /**
         * Creates an InitializeTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InitializeTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InitializeTask} InitializeTask
         */
        InitializeTask.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.InitializeTask)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.InitializeTask();
            if (object.metadata != null) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.InitializeTask.metadata: object expected");
                message.metadata = $root.documentation.TaskMetadata.fromObject(object.metadata, long + 1);
            }
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.InitializeTask.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation, long + 1);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.InitializeTask.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository, long + 1);
            }
            if (object.structure) {
                if (!Array.isArray(object.structure))
                    throw TypeError(".documentation.InitializeTask.structure: array expected");
                message.structure = [];
                for (var i = 0; i < object.structure.length; ++i) {
                    if (typeof object.structure[i] !== "object")
                        throw TypeError(".documentation.InitializeTask.structure: object expected");
                    message.structure[i] = $root.documentation.FileStructure.fromObject(object.structure[i], long + 1);
                }
            }
            if (object.keyFiles) {
                if (!Array.isArray(object.keyFiles))
                    throw TypeError(".documentation.InitializeTask.keyFiles: array expected");
                message.keyFiles = [];
                for (var i = 0; i < object.keyFiles.length; ++i) {
                    if (typeof object.keyFiles[i] !== "object")
                        throw TypeError(".documentation.InitializeTask.keyFiles: object expected");
                    message.keyFiles[i] = $root.documentation.FileContent.fromObject(object.keyFiles[i], long + 1);
                }
            }
            if (object.sampleFiles) {
                if (!Array.isArray(object.sampleFiles))
                    throw TypeError(".documentation.InitializeTask.sampleFiles: array expected");
                message.sampleFiles = [];
                for (var i = 0; i < object.sampleFiles.length; ++i) {
                    if (typeof object.sampleFiles[i] !== "object")
                        throw TypeError(".documentation.InitializeTask.sampleFiles: object expected");
                    message.sampleFiles[i] = $root.documentation.FileContent.fromObject(object.sampleFiles[i], long + 1);
                }
            }
            if (object.packageInfo != null) {
                if (typeof object.packageInfo !== "object")
                    throw TypeError(".documentation.InitializeTask.packageInfo: object expected");
                message.packageInfo = $root.documentation.PackageInfo.fromObject(object.packageInfo, long + 1);
            }
            if (object.configId != null)
                message.configId = String(object.configId);
            return message;
        };

        /**
         * Creates a plain object from an InitializeTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InitializeTask
         * @static
         * @param {documentation.InitializeTask} message InitializeTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InitializeTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.structure = [];
                object.keyFiles = [];
                object.sampleFiles = [];
            }
            if (options.defaults) {
                object.metadata = null;
                object.installation = null;
                object.repository = null;
                object.packageInfo = null;
            }
            if (message.metadata != null && message.hasOwnProperty("metadata"))
                object.metadata = $root.documentation.TaskMetadata.toObject(message.metadata, options);
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.structure && message.structure.length) {
                object.structure = [];
                for (var j = 0; j < message.structure.length; ++j)
                    object.structure[j] = $root.documentation.FileStructure.toObject(message.structure[j], options);
            }
            if (message.keyFiles && message.keyFiles.length) {
                object.keyFiles = [];
                for (var j = 0; j < message.keyFiles.length; ++j)
                    object.keyFiles[j] = $root.documentation.FileContent.toObject(message.keyFiles[j], options);
            }
            if (message.sampleFiles && message.sampleFiles.length) {
                object.sampleFiles = [];
                for (var j = 0; j < message.sampleFiles.length; ++j)
                    object.sampleFiles[j] = $root.documentation.FileContent.toObject(message.sampleFiles[j], options);
            }
            if (message.packageInfo != null && message.hasOwnProperty("packageInfo"))
                object.packageInfo = $root.documentation.PackageInfo.toObject(message.packageInfo, options);
            if (message.configId != null && message.hasOwnProperty("configId")) {
                object.configId = message.configId;
                if (options.oneofs)
                    object._configId = "configId";
            }
            return object;
        };

        /**
         * Converts this InitializeTask to JSON.
         * @function toJSON
         * @memberof documentation.InitializeTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InitializeTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InitializeTask
         * @function getTypeUrl
         * @memberof documentation.InitializeTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InitializeTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InitializeTask";
        };

        return InitializeTask;
    })();

    documentation.UpdateTask = (function() {

        /**
         * Properties of an UpdateTask.
         * @memberof documentation
         * @interface IUpdateTask
         * @property {documentation.ITaskMetadata|null} [metadata] UpdateTask metadata
         * @property {documentation.IInstallation|null} [installation] UpdateTask installation
         * @property {documentation.IRepository|null} [repository] UpdateTask repository
         * @property {Array.<documentation.ICommit>|null} [commits] UpdateTask commits
         * @property {Array.<documentation.IFileChange>|null} [changedFiles] UpdateTask changedFiles
         * @property {Object.<string,documentation.IFileContent>|null} [fileContents] UpdateTask fileContents
         * @property {Array.<documentation.IReadmeFile>|null} [currentReadmeFiles] UpdateTask currentReadmeFiles
         * @property {string|null} [configId] UpdateTask configId
         */

        /**
         * Constructs a new UpdateTask.
         * @memberof documentation
         * @classdesc Represents an UpdateTask.
         * @implements IUpdateTask
         * @constructor
         * @param {documentation.IUpdateTask=} [properties] Properties to set
         */
        function UpdateTask(properties) {
            this.commits = [];
            this.changedFiles = [];
            this.fileContents = {};
            this.currentReadmeFiles = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateTask metadata.
         * @member {documentation.ITaskMetadata|null|undefined} metadata
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.metadata = null;

        /**
         * UpdateTask installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.installation = null;

        /**
         * UpdateTask repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.repository = null;

        /**
         * UpdateTask commits.
         * @member {Array.<documentation.ICommit>} commits
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.commits = $util.emptyArray;

        /**
         * UpdateTask changedFiles.
         * @member {Array.<documentation.IFileChange>} changedFiles
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.changedFiles = $util.emptyArray;

        /**
         * UpdateTask fileContents.
         * @member {Object.<string,documentation.IFileContent>} fileContents
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.fileContents = $util.emptyObject;

        /**
         * UpdateTask currentReadmeFiles.
         * @member {Array.<documentation.IReadmeFile>} currentReadmeFiles
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.currentReadmeFiles = $util.emptyArray;

        /**
         * UpdateTask configId.
         * @member {string|null|undefined} configId
         * @memberof documentation.UpdateTask
         * @instance
         */
        UpdateTask.prototype.configId = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(UpdateTask.prototype, "_configId", {
            get: $util.oneOfGetter($oneOfFields = ["configId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new UpdateTask instance using the specified properties.
         * @function create
         * @memberof documentation.UpdateTask
         * @static
         * @param {documentation.IUpdateTask=} [properties] Properties to set
         * @returns {documentation.UpdateTask} UpdateTask instance
         */
        UpdateTask.create = function create(properties) {
            return new UpdateTask(properties);
        };

        /**
         * Encodes the specified UpdateTask message. Does not implicitly {@link documentation.UpdateTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.UpdateTask
         * @static
         * @param {documentation.IUpdateTask} message UpdateTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                $root.documentation.TaskMetadata.encode(message.metadata, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.commits != null && message.commits.length)
                for (var i = 0; i < message.commits.length; ++i)
                    $root.documentation.Commit.encode(message.commits[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.changedFiles != null && message.changedFiles.length)
                for (var i = 0; i < message.changedFiles.length; ++i)
                    $root.documentation.FileChange.encode(message.changedFiles[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.fileContents != null && Object.hasOwnProperty.call(message, "fileContents"))
                for (var keys = Object.keys(message.fileContents), i = 0; i < keys.length; ++i) {
                    writer.uint32(/* id 6, wireType 2 =*/50).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]);
                    $root.documentation.FileContent.encode(message.fileContents[keys[i]], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim().ldelim();
                }
            if (message.currentReadmeFiles != null && message.currentReadmeFiles.length)
                for (var i = 0; i < message.currentReadmeFiles.length; ++i)
                    $root.documentation.ReadmeFile.encode(message.currentReadmeFiles[i], writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.configId != null && Object.hasOwnProperty.call(message, "configId"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.configId);
            return writer;
        };

        /**
         * Encodes the specified UpdateTask message, length delimited. Does not implicitly {@link documentation.UpdateTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.UpdateTask
         * @static
         * @param {documentation.IUpdateTask} message UpdateTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.UpdateTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.UpdateTask} UpdateTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateTask.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.UpdateTask(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.metadata = $root.documentation.TaskMetadata.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        if (!(message.commits && message.commits.length))
                            message.commits = [];
                        message.commits.push($root.documentation.Commit.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 5: {
                        if (!(message.changedFiles && message.changedFiles.length))
                            message.changedFiles = [];
                        message.changedFiles.push($root.documentation.FileChange.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 6: {
                        if (message.fileContents === $util.emptyObject)
                            message.fileContents = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = null;
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = $root.documentation.FileContent.decode(reader, reader.uint32(), undefined, long + 1);
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.fileContents, key);
                        message.fileContents[key] = value;
                        break;
                    }
                case 7: {
                        if (!(message.currentReadmeFiles && message.currentReadmeFiles.length))
                            message.currentReadmeFiles = [];
                        message.currentReadmeFiles.push($root.documentation.ReadmeFile.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 8: {
                        message.configId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.UpdateTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.UpdateTask} UpdateTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateTask message.
         * @function verify
         * @memberof documentation.UpdateTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateTask.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                var error = $root.documentation.TaskMetadata.verify(message.metadata, long + 1);
                if (error)
                    return "metadata." + error;
            }
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation, long + 1);
                if (error)
                    return "installation." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository, long + 1);
                if (error)
                    return "repository." + error;
            }
            if (message.commits != null && message.hasOwnProperty("commits")) {
                if (!Array.isArray(message.commits))
                    return "commits: array expected";
                for (var i = 0; i < message.commits.length; ++i) {
                    var error = $root.documentation.Commit.verify(message.commits[i], long + 1);
                    if (error)
                        return "commits." + error;
                }
            }
            if (message.changedFiles != null && message.hasOwnProperty("changedFiles")) {
                if (!Array.isArray(message.changedFiles))
                    return "changedFiles: array expected";
                for (var i = 0; i < message.changedFiles.length; ++i) {
                    var error = $root.documentation.FileChange.verify(message.changedFiles[i], long + 1);
                    if (error)
                        return "changedFiles." + error;
                }
            }
            if (message.fileContents != null && message.hasOwnProperty("fileContents")) {
                if (!$util.isObject(message.fileContents))
                    return "fileContents: object expected";
                var key = Object.keys(message.fileContents);
                for (var i = 0; i < key.length; ++i) {
                    var error = $root.documentation.FileContent.verify(message.fileContents[key[i]], long + 1);
                    if (error)
                        return "fileContents." + error;
                }
            }
            if (message.currentReadmeFiles != null && message.hasOwnProperty("currentReadmeFiles")) {
                if (!Array.isArray(message.currentReadmeFiles))
                    return "currentReadmeFiles: array expected";
                for (var i = 0; i < message.currentReadmeFiles.length; ++i) {
                    var error = $root.documentation.ReadmeFile.verify(message.currentReadmeFiles[i], long + 1);
                    if (error)
                        return "currentReadmeFiles." + error;
                }
            }
            if (message.configId != null && message.hasOwnProperty("configId")) {
                properties._configId = 1;
                if (!$util.isString(message.configId))
                    return "configId: string expected";
            }
            return null;
        };

        /**
         * Creates an UpdateTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.UpdateTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.UpdateTask} UpdateTask
         */
        UpdateTask.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.UpdateTask)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.UpdateTask();
            if (object.metadata != null) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.UpdateTask.metadata: object expected");
                message.metadata = $root.documentation.TaskMetadata.fromObject(object.metadata, long + 1);
            }
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.UpdateTask.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation, long + 1);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.UpdateTask.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository, long + 1);
            }
            if (object.commits) {
                if (!Array.isArray(object.commits))
                    throw TypeError(".documentation.UpdateTask.commits: array expected");
                message.commits = [];
                for (var i = 0; i < object.commits.length; ++i) {
                    if (typeof object.commits[i] !== "object")
                        throw TypeError(".documentation.UpdateTask.commits: object expected");
                    message.commits[i] = $root.documentation.Commit.fromObject(object.commits[i], long + 1);
                }
            }
            if (object.changedFiles) {
                if (!Array.isArray(object.changedFiles))
                    throw TypeError(".documentation.UpdateTask.changedFiles: array expected");
                message.changedFiles = [];
                for (var i = 0; i < object.changedFiles.length; ++i) {
                    if (typeof object.changedFiles[i] !== "object")
                        throw TypeError(".documentation.UpdateTask.changedFiles: object expected");
                    message.changedFiles[i] = $root.documentation.FileChange.fromObject(object.changedFiles[i], long + 1);
                }
            }
            if (object.fileContents) {
                if (typeof object.fileContents !== "object")
                    throw TypeError(".documentation.UpdateTask.fileContents: object expected");
                message.fileContents = {};
                for (var keys = Object.keys(object.fileContents), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.fileContents, keys[i]);
                    if (typeof object.fileContents[keys[i]] !== "object")
                        throw TypeError(".documentation.UpdateTask.fileContents: object expected");
                    message.fileContents[keys[i]] = $root.documentation.FileContent.fromObject(object.fileContents[keys[i]], long + 1);
                }
            }
            if (object.currentReadmeFiles) {
                if (!Array.isArray(object.currentReadmeFiles))
                    throw TypeError(".documentation.UpdateTask.currentReadmeFiles: array expected");
                message.currentReadmeFiles = [];
                for (var i = 0; i < object.currentReadmeFiles.length; ++i) {
                    if (typeof object.currentReadmeFiles[i] !== "object")
                        throw TypeError(".documentation.UpdateTask.currentReadmeFiles: object expected");
                    message.currentReadmeFiles[i] = $root.documentation.ReadmeFile.fromObject(object.currentReadmeFiles[i], long + 1);
                }
            }
            if (object.configId != null)
                message.configId = String(object.configId);
            return message;
        };

        /**
         * Creates a plain object from an UpdateTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.UpdateTask
         * @static
         * @param {documentation.UpdateTask} message UpdateTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.commits = [];
                object.changedFiles = [];
                object.currentReadmeFiles = [];
            }
            if (options.objects || options.defaults)
                object.fileContents = {};
            if (options.defaults) {
                object.metadata = null;
                object.installation = null;
                object.repository = null;
            }
            if (message.metadata != null && message.hasOwnProperty("metadata"))
                object.metadata = $root.documentation.TaskMetadata.toObject(message.metadata, options);
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.commits && message.commits.length) {
                object.commits = [];
                for (var j = 0; j < message.commits.length; ++j)
                    object.commits[j] = $root.documentation.Commit.toObject(message.commits[j], options);
            }
            if (message.changedFiles && message.changedFiles.length) {
                object.changedFiles = [];
                for (var j = 0; j < message.changedFiles.length; ++j)
                    object.changedFiles[j] = $root.documentation.FileChange.toObject(message.changedFiles[j], options);
            }
            var keys2;
            if (message.fileContents && (keys2 = Object.keys(message.fileContents)).length) {
                object.fileContents = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.fileContents, keys2[j]);
                    object.fileContents[keys2[j]] = $root.documentation.FileContent.toObject(message.fileContents[keys2[j]], options);
                }
            }
            if (message.currentReadmeFiles && message.currentReadmeFiles.length) {
                object.currentReadmeFiles = [];
                for (var j = 0; j < message.currentReadmeFiles.length; ++j)
                    object.currentReadmeFiles[j] = $root.documentation.ReadmeFile.toObject(message.currentReadmeFiles[j], options);
            }
            if (message.configId != null && message.hasOwnProperty("configId")) {
                object.configId = message.configId;
                if (options.oneofs)
                    object._configId = "configId";
            }
            return object;
        };

        /**
         * Converts this UpdateTask to JSON.
         * @function toJSON
         * @memberof documentation.UpdateTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateTask
         * @function getTypeUrl
         * @memberof documentation.UpdateTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.UpdateTask";
        };

        return UpdateTask;
    })();

    documentation.RepoDelete = (function() {

        /**
         * Properties of a RepoDelete.
         * @memberof documentation
         * @interface IRepoDelete
         * @property {string|null} [repoId] RepoDelete repoId
         */

        /**
         * Constructs a new RepoDelete.
         * @memberof documentation
         * @classdesc Represents a RepoDelete.
         * @implements IRepoDelete
         * @constructor
         * @param {documentation.IRepoDelete=} [properties] Properties to set
         */
        function RepoDelete(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RepoDelete repoId.
         * @member {string} repoId
         * @memberof documentation.RepoDelete
         * @instance
         */
        RepoDelete.prototype.repoId = "";

        /**
         * Creates a new RepoDelete instance using the specified properties.
         * @function create
         * @memberof documentation.RepoDelete
         * @static
         * @param {documentation.IRepoDelete=} [properties] Properties to set
         * @returns {documentation.RepoDelete} RepoDelete instance
         */
        RepoDelete.create = function create(properties) {
            return new RepoDelete(properties);
        };

        /**
         * Encodes the specified RepoDelete message. Does not implicitly {@link documentation.RepoDelete.verify|verify} messages.
         * @function encode
         * @memberof documentation.RepoDelete
         * @static
         * @param {documentation.IRepoDelete} message RepoDelete message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepoDelete.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repoId != null && Object.hasOwnProperty.call(message, "repoId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.repoId);
            return writer;
        };

        /**
         * Encodes the specified RepoDelete message, length delimited. Does not implicitly {@link documentation.RepoDelete.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.RepoDelete
         * @static
         * @param {documentation.IRepoDelete} message RepoDelete message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepoDelete.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RepoDelete message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.RepoDelete
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.RepoDelete} RepoDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepoDelete.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.RepoDelete();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repoId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RepoDelete message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.RepoDelete
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.RepoDelete} RepoDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepoDelete.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RepoDelete message.
         * @function verify
         * @memberof documentation.RepoDelete
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RepoDelete.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                if (!$util.isString(message.repoId))
                    return "repoId: string expected";
            return null;
        };

        /**
         * Creates a RepoDelete message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.RepoDelete
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.RepoDelete} RepoDelete
         */
        RepoDelete.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.RepoDelete)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.RepoDelete();
            if (object.repoId != null)
                message.repoId = String(object.repoId);
            return message;
        };

        /**
         * Creates a plain object from a RepoDelete message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.RepoDelete
         * @static
         * @param {documentation.RepoDelete} message RepoDelete
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RepoDelete.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.repoId = "";
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                object.repoId = message.repoId;
            return object;
        };

        /**
         * Converts this RepoDelete to JSON.
         * @function toJSON
         * @memberof documentation.RepoDelete
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RepoDelete.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RepoDelete
         * @function getTypeUrl
         * @memberof documentation.RepoDelete
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RepoDelete.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.RepoDelete";
        };

        return RepoDelete;
    })();

    documentation.ProjectDelete = (function() {

        /**
         * Properties of a ProjectDelete.
         * @memberof documentation
         * @interface IProjectDelete
         * @property {boolean|null} [deleteProject] ProjectDelete deleteProject
         */

        /**
         * Constructs a new ProjectDelete.
         * @memberof documentation
         * @classdesc Represents a ProjectDelete.
         * @implements IProjectDelete
         * @constructor
         * @param {documentation.IProjectDelete=} [properties] Properties to set
         */
        function ProjectDelete(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProjectDelete deleteProject.
         * @member {boolean} deleteProject
         * @memberof documentation.ProjectDelete
         * @instance
         */
        ProjectDelete.prototype.deleteProject = false;

        /**
         * Creates a new ProjectDelete instance using the specified properties.
         * @function create
         * @memberof documentation.ProjectDelete
         * @static
         * @param {documentation.IProjectDelete=} [properties] Properties to set
         * @returns {documentation.ProjectDelete} ProjectDelete instance
         */
        ProjectDelete.create = function create(properties) {
            return new ProjectDelete(properties);
        };

        /**
         * Encodes the specified ProjectDelete message. Does not implicitly {@link documentation.ProjectDelete.verify|verify} messages.
         * @function encode
         * @memberof documentation.ProjectDelete
         * @static
         * @param {documentation.IProjectDelete} message ProjectDelete message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectDelete.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.deleteProject != null && Object.hasOwnProperty.call(message, "deleteProject"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.deleteProject);
            return writer;
        };

        /**
         * Encodes the specified ProjectDelete message, length delimited. Does not implicitly {@link documentation.ProjectDelete.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ProjectDelete
         * @static
         * @param {documentation.IProjectDelete} message ProjectDelete message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectDelete.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProjectDelete message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ProjectDelete
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ProjectDelete} ProjectDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectDelete.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ProjectDelete();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.deleteProject = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProjectDelete message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ProjectDelete
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ProjectDelete} ProjectDelete
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectDelete.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProjectDelete message.
         * @function verify
         * @memberof documentation.ProjectDelete
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProjectDelete.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.deleteProject != null && message.hasOwnProperty("deleteProject"))
                if (typeof message.deleteProject !== "boolean")
                    return "deleteProject: boolean expected";
            return null;
        };

        /**
         * Creates a ProjectDelete message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ProjectDelete
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ProjectDelete} ProjectDelete
         */
        ProjectDelete.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.ProjectDelete)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.ProjectDelete();
            if (object.deleteProject != null)
                message.deleteProject = Boolean(object.deleteProject);
            return message;
        };

        /**
         * Creates a plain object from a ProjectDelete message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ProjectDelete
         * @static
         * @param {documentation.ProjectDelete} message ProjectDelete
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProjectDelete.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.deleteProject = false;
            if (message.deleteProject != null && message.hasOwnProperty("deleteProject"))
                object.deleteProject = message.deleteProject;
            return object;
        };

        /**
         * Converts this ProjectDelete to JSON.
         * @function toJSON
         * @memberof documentation.ProjectDelete
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProjectDelete.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProjectDelete
         * @function getTypeUrl
         * @memberof documentation.ProjectDelete
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProjectDelete.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ProjectDelete";
        };

        return ProjectDelete;
    })();

    documentation.DeleteTask = (function() {

        /**
         * Properties of a DeleteTask.
         * @memberof documentation
         * @interface IDeleteTask
         * @property {documentation.ITaskMetadata|null} [metadata] DeleteTask metadata
         * @property {string|null} [projectId] DeleteTask projectId
         * @property {documentation.IRepoDelete|null} [repo] DeleteTask repo
         * @property {documentation.IProjectDelete|null} [project] DeleteTask project
         */

        /**
         * Constructs a new DeleteTask.
         * @memberof documentation
         * @classdesc Represents a DeleteTask.
         * @implements IDeleteTask
         * @constructor
         * @param {documentation.IDeleteTask=} [properties] Properties to set
         */
        function DeleteTask(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DeleteTask metadata.
         * @member {documentation.ITaskMetadata|null|undefined} metadata
         * @memberof documentation.DeleteTask
         * @instance
         */
        DeleteTask.prototype.metadata = null;

        /**
         * DeleteTask projectId.
         * @member {string} projectId
         * @memberof documentation.DeleteTask
         * @instance
         */
        DeleteTask.prototype.projectId = "";

        /**
         * DeleteTask repo.
         * @member {documentation.IRepoDelete|null|undefined} repo
         * @memberof documentation.DeleteTask
         * @instance
         */
        DeleteTask.prototype.repo = null;

        /**
         * DeleteTask project.
         * @member {documentation.IProjectDelete|null|undefined} project
         * @memberof documentation.DeleteTask
         * @instance
         */
        DeleteTask.prototype.project = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        /**
         * DeleteTask target.
         * @member {"repo"|"project"|undefined} target
         * @memberof documentation.DeleteTask
         * @instance
         */
        Object.defineProperty(DeleteTask.prototype, "target", {
            get: $util.oneOfGetter($oneOfFields = ["repo", "project"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new DeleteTask instance using the specified properties.
         * @function create
         * @memberof documentation.DeleteTask
         * @static
         * @param {documentation.IDeleteTask=} [properties] Properties to set
         * @returns {documentation.DeleteTask} DeleteTask instance
         */
        DeleteTask.create = function create(properties) {
            return new DeleteTask(properties);
        };

        /**
         * Encodes the specified DeleteTask message. Does not implicitly {@link documentation.DeleteTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.DeleteTask
         * @static
         * @param {documentation.IDeleteTask} message DeleteTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DeleteTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                $root.documentation.TaskMetadata.encode(message.metadata, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.projectId != null && Object.hasOwnProperty.call(message, "projectId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.projectId);
            if (message.repo != null && Object.hasOwnProperty.call(message, "repo"))
                $root.documentation.RepoDelete.encode(message.repo, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.project != null && Object.hasOwnProperty.call(message, "project"))
                $root.documentation.ProjectDelete.encode(message.project, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified DeleteTask message, length delimited. Does not implicitly {@link documentation.DeleteTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.DeleteTask
         * @static
         * @param {documentation.IDeleteTask} message DeleteTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DeleteTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DeleteTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.DeleteTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.DeleteTask} DeleteTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DeleteTask.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.DeleteTask();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.metadata = $root.documentation.TaskMetadata.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.projectId = reader.string();
                        break;
                    }
                case 3: {
                        message.repo = $root.documentation.RepoDelete.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.project = $root.documentation.ProjectDelete.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DeleteTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.DeleteTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.DeleteTask} DeleteTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DeleteTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DeleteTask message.
         * @function verify
         * @memberof documentation.DeleteTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DeleteTask.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                var error = $root.documentation.TaskMetadata.verify(message.metadata, long + 1);
                if (error)
                    return "metadata." + error;
            }
            if (message.projectId != null && message.hasOwnProperty("projectId"))
                if (!$util.isString(message.projectId))
                    return "projectId: string expected";
            if (message.repo != null && message.hasOwnProperty("repo")) {
                properties.target = 1;
                {
                    var error = $root.documentation.RepoDelete.verify(message.repo, long + 1);
                    if (error)
                        return "repo." + error;
                }
            }
            if (message.project != null && message.hasOwnProperty("project")) {
                if (properties.target === 1)
                    return "target: multiple values";
                properties.target = 1;
                {
                    var error = $root.documentation.ProjectDelete.verify(message.project, long + 1);
                    if (error)
                        return "project." + error;
                }
            }
            return null;
        };

        /**
         * Creates a DeleteTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.DeleteTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.DeleteTask} DeleteTask
         */
        DeleteTask.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.DeleteTask)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.DeleteTask();
            if (object.metadata != null) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.DeleteTask.metadata: object expected");
                message.metadata = $root.documentation.TaskMetadata.fromObject(object.metadata, long + 1);
            }
            if (object.projectId != null)
                message.projectId = String(object.projectId);
            if (object.repo != null) {
                if (typeof object.repo !== "object")
                    throw TypeError(".documentation.DeleteTask.repo: object expected");
                message.repo = $root.documentation.RepoDelete.fromObject(object.repo, long + 1);
            }
            if (object.project != null) {
                if (typeof object.project !== "object")
                    throw TypeError(".documentation.DeleteTask.project: object expected");
                message.project = $root.documentation.ProjectDelete.fromObject(object.project, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a DeleteTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.DeleteTask
         * @static
         * @param {documentation.DeleteTask} message DeleteTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DeleteTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.metadata = null;
                object.projectId = "";
            }
            if (message.metadata != null && message.hasOwnProperty("metadata"))
                object.metadata = $root.documentation.TaskMetadata.toObject(message.metadata, options);
            if (message.projectId != null && message.hasOwnProperty("projectId"))
                object.projectId = message.projectId;
            if (message.repo != null && message.hasOwnProperty("repo")) {
                object.repo = $root.documentation.RepoDelete.toObject(message.repo, options);
                if (options.oneofs)
                    object.target = "repo";
            }
            if (message.project != null && message.hasOwnProperty("project")) {
                object.project = $root.documentation.ProjectDelete.toObject(message.project, options);
                if (options.oneofs)
                    object.target = "project";
            }
            return object;
        };

        /**
         * Converts this DeleteTask to JSON.
         * @function toJSON
         * @memberof documentation.DeleteTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DeleteTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for DeleteTask
         * @function getTypeUrl
         * @memberof documentation.DeleteTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        DeleteTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.DeleteTask";
        };

        return DeleteTask;
    })();

    documentation.InitRepository = (function() {

        /**
         * Properties of an InitRepository.
         * @memberof documentation
         * @interface IInitRepository
         * @property {string|null} [repositoryId] InitRepository repositoryId
         * @property {string|null} [installationId] InitRepository installationId
         * @property {string|null} [githubRepoId] InitRepository githubRepoId
         * @property {string|null} [fullName] InitRepository fullName
         * @property {string|null} [defaultBranch] InitRepository defaultBranch
         * @property {Object.<string,number>|null} [languagePercentages] InitRepository languagePercentages
         */

        /**
         * Constructs a new InitRepository.
         * @memberof documentation
         * @classdesc Represents an InitRepository.
         * @implements IInitRepository
         * @constructor
         * @param {documentation.IInitRepository=} [properties] Properties to set
         */
        function InitRepository(properties) {
            this.languagePercentages = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InitRepository repositoryId.
         * @member {string} repositoryId
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.repositoryId = "";

        /**
         * InitRepository installationId.
         * @member {string} installationId
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.installationId = "";

        /**
         * InitRepository githubRepoId.
         * @member {string} githubRepoId
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.githubRepoId = "";

        /**
         * InitRepository fullName.
         * @member {string} fullName
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.fullName = "";

        /**
         * InitRepository defaultBranch.
         * @member {string} defaultBranch
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.defaultBranch = "";

        /**
         * InitRepository languagePercentages.
         * @member {Object.<string,number>} languagePercentages
         * @memberof documentation.InitRepository
         * @instance
         */
        InitRepository.prototype.languagePercentages = $util.emptyObject;

        /**
         * Creates a new InitRepository instance using the specified properties.
         * @function create
         * @memberof documentation.InitRepository
         * @static
         * @param {documentation.IInitRepository=} [properties] Properties to set
         * @returns {documentation.InitRepository} InitRepository instance
         */
        InitRepository.create = function create(properties) {
            return new InitRepository(properties);
        };

        /**
         * Encodes the specified InitRepository message. Does not implicitly {@link documentation.InitRepository.verify|verify} messages.
         * @function encode
         * @memberof documentation.InitRepository
         * @static
         * @param {documentation.IInitRepository} message InitRepository message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitRepository.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repositoryId != null && Object.hasOwnProperty.call(message, "repositoryId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.repositoryId);
            if (message.installationId != null && Object.hasOwnProperty.call(message, "installationId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.installationId);
            if (message.githubRepoId != null && Object.hasOwnProperty.call(message, "githubRepoId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.githubRepoId);
            if (message.fullName != null && Object.hasOwnProperty.call(message, "fullName"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.fullName);
            if (message.defaultBranch != null && Object.hasOwnProperty.call(message, "defaultBranch"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.defaultBranch);
            if (message.languagePercentages != null && Object.hasOwnProperty.call(message, "languagePercentages"))
                for (var keys = Object.keys(message.languagePercentages), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 1 =*/17).double(message.languagePercentages[keys[i]]).ldelim();
            return writer;
        };

        /**
         * Encodes the specified InitRepository message, length delimited. Does not implicitly {@link documentation.InitRepository.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InitRepository
         * @static
         * @param {documentation.IInitRepository} message InitRepository message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitRepository.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InitRepository message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InitRepository
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InitRepository} InitRepository
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitRepository.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InitRepository(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repositoryId = reader.string();
                        break;
                    }
                case 2: {
                        message.installationId = reader.string();
                        break;
                    }
                case 3: {
                        message.githubRepoId = reader.string();
                        break;
                    }
                case 4: {
                        message.fullName = reader.string();
                        break;
                    }
                case 5: {
                        message.defaultBranch = reader.string();
                        break;
                    }
                case 6: {
                        if (message.languagePercentages === $util.emptyObject)
                            message.languagePercentages = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = 0;
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.double();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.languagePercentages, key);
                        message.languagePercentages[key] = value;
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InitRepository message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InitRepository
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InitRepository} InitRepository
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitRepository.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InitRepository message.
         * @function verify
         * @memberof documentation.InitRepository
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InitRepository.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.repositoryId != null && message.hasOwnProperty("repositoryId"))
                if (!$util.isString(message.repositoryId))
                    return "repositoryId: string expected";
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                if (!$util.isString(message.installationId))
                    return "installationId: string expected";
            if (message.githubRepoId != null && message.hasOwnProperty("githubRepoId"))
                if (!$util.isString(message.githubRepoId))
                    return "githubRepoId: string expected";
            if (message.fullName != null && message.hasOwnProperty("fullName"))
                if (!$util.isString(message.fullName))
                    return "fullName: string expected";
            if (message.defaultBranch != null && message.hasOwnProperty("defaultBranch"))
                if (!$util.isString(message.defaultBranch))
                    return "defaultBranch: string expected";
            if (message.languagePercentages != null && message.hasOwnProperty("languagePercentages")) {
                if (!$util.isObject(message.languagePercentages))
                    return "languagePercentages: object expected";
                var key = Object.keys(message.languagePercentages);
                for (var i = 0; i < key.length; ++i)
                    if (typeof message.languagePercentages[key[i]] !== "number")
                        return "languagePercentages: number{k:string} expected";
            }
            return null;
        };

        /**
         * Creates an InitRepository message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InitRepository
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InitRepository} InitRepository
         */
        InitRepository.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.InitRepository)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.InitRepository();
            if (object.repositoryId != null)
                message.repositoryId = String(object.repositoryId);
            if (object.installationId != null)
                message.installationId = String(object.installationId);
            if (object.githubRepoId != null)
                message.githubRepoId = String(object.githubRepoId);
            if (object.fullName != null)
                message.fullName = String(object.fullName);
            if (object.defaultBranch != null)
                message.defaultBranch = String(object.defaultBranch);
            if (object.languagePercentages) {
                if (typeof object.languagePercentages !== "object")
                    throw TypeError(".documentation.InitRepository.languagePercentages: object expected");
                message.languagePercentages = {};
                for (var keys = Object.keys(object.languagePercentages), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.languagePercentages, keys[i]);
                    message.languagePercentages[keys[i]] = Number(object.languagePercentages[keys[i]]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from an InitRepository message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InitRepository
         * @static
         * @param {documentation.InitRepository} message InitRepository
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InitRepository.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.objects || options.defaults)
                object.languagePercentages = {};
            if (options.defaults) {
                object.repositoryId = "";
                object.installationId = "";
                object.githubRepoId = "";
                object.fullName = "";
                object.defaultBranch = "";
            }
            if (message.repositoryId != null && message.hasOwnProperty("repositoryId"))
                object.repositoryId = message.repositoryId;
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                object.installationId = message.installationId;
            if (message.githubRepoId != null && message.hasOwnProperty("githubRepoId"))
                object.githubRepoId = message.githubRepoId;
            if (message.fullName != null && message.hasOwnProperty("fullName"))
                object.fullName = message.fullName;
            if (message.defaultBranch != null && message.hasOwnProperty("defaultBranch"))
                object.defaultBranch = message.defaultBranch;
            var keys2;
            if (message.languagePercentages && (keys2 = Object.keys(message.languagePercentages)).length) {
                object.languagePercentages = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.languagePercentages, keys2[j]);
                    object.languagePercentages[keys2[j]] = options.json && !isFinite(message.languagePercentages[keys2[j]]) ? String(message.languagePercentages[keys2[j]]) : message.languagePercentages[keys2[j]];
                }
            }
            return object;
        };

        /**
         * Converts this InitRepository to JSON.
         * @function toJSON
         * @memberof documentation.InitRepository
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InitRepository.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InitRepository
         * @function getTypeUrl
         * @memberof documentation.InitRepository
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InitRepository.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InitRepository";
        };

        return InitRepository;
    })();

    documentation.ProjectInitTask = (function() {

        /**
         * Properties of a ProjectInitTask.
         * @memberof documentation
         * @interface IProjectInitTask
         * @property {documentation.ITaskMetadata|null} [metadata] ProjectInitTask metadata
         * @property {string|null} [projectId] ProjectInitTask projectId
         * @property {string|null} [ownerId] ProjectInitTask ownerId
         * @property {string|null} [name] ProjectInitTask name
         * @property {Array.<documentation.IInitRepository>|null} [repos] ProjectInitTask repos
         */

        /**
         * Constructs a new ProjectInitTask.
         * @memberof documentation
         * @classdesc Represents a ProjectInitTask.
         * @implements IProjectInitTask
         * @constructor
         * @param {documentation.IProjectInitTask=} [properties] Properties to set
         */
        function ProjectInitTask(properties) {
            this.repos = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ProjectInitTask metadata.
         * @member {documentation.ITaskMetadata|null|undefined} metadata
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.metadata = null;

        /**
         * ProjectInitTask projectId.
         * @member {string} projectId
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.projectId = "";

        /**
         * ProjectInitTask ownerId.
         * @member {string} ownerId
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.ownerId = "";

        /**
         * ProjectInitTask name.
         * @member {string|null|undefined} name
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.name = null;

        /**
         * ProjectInitTask repos.
         * @member {Array.<documentation.IInitRepository>} repos
         * @memberof documentation.ProjectInitTask
         * @instance
         */
        ProjectInitTask.prototype.repos = $util.emptyArray;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(ProjectInitTask.prototype, "_name", {
            get: $util.oneOfGetter($oneOfFields = ["name"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new ProjectInitTask instance using the specified properties.
         * @function create
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {documentation.IProjectInitTask=} [properties] Properties to set
         * @returns {documentation.ProjectInitTask} ProjectInitTask instance
         */
        ProjectInitTask.create = function create(properties) {
            return new ProjectInitTask(properties);
        };

        /**
         * Encodes the specified ProjectInitTask message. Does not implicitly {@link documentation.ProjectInitTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {documentation.IProjectInitTask} message ProjectInitTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectInitTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                $root.documentation.TaskMetadata.encode(message.metadata, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.projectId != null && Object.hasOwnProperty.call(message, "projectId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.projectId);
            if (message.ownerId != null && Object.hasOwnProperty.call(message, "ownerId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.ownerId);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
            if (message.repos != null && message.repos.length)
                for (var i = 0; i < message.repos.length; ++i)
                    $root.documentation.InitRepository.encode(message.repos[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ProjectInitTask message, length delimited. Does not implicitly {@link documentation.ProjectInitTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {documentation.IProjectInitTask} message ProjectInitTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProjectInitTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ProjectInitTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ProjectInitTask} ProjectInitTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectInitTask.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ProjectInitTask();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.metadata = $root.documentation.TaskMetadata.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.projectId = reader.string();
                        break;
                    }
                case 3: {
                        message.ownerId = reader.string();
                        break;
                    }
                case 4: {
                        message.name = reader.string();
                        break;
                    }
                case 5: {
                        if (!(message.repos && message.repos.length))
                            message.repos = [];
                        message.repos.push($root.documentation.InitRepository.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ProjectInitTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ProjectInitTask} ProjectInitTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProjectInitTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProjectInitTask message.
         * @function verify
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProjectInitTask.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                var error = $root.documentation.TaskMetadata.verify(message.metadata, long + 1);
                if (error)
                    return "metadata." + error;
            }
            if (message.projectId != null && message.hasOwnProperty("projectId"))
                if (!$util.isString(message.projectId))
                    return "projectId: string expected";
            if (message.ownerId != null && message.hasOwnProperty("ownerId"))
                if (!$util.isString(message.ownerId))
                    return "ownerId: string expected";
            if (message.name != null && message.hasOwnProperty("name")) {
                properties._name = 1;
                if (!$util.isString(message.name))
                    return "name: string expected";
            }
            if (message.repos != null && message.hasOwnProperty("repos")) {
                if (!Array.isArray(message.repos))
                    return "repos: array expected";
                for (var i = 0; i < message.repos.length; ++i) {
                    var error = $root.documentation.InitRepository.verify(message.repos[i], long + 1);
                    if (error)
                        return "repos." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ProjectInitTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ProjectInitTask} ProjectInitTask
         */
        ProjectInitTask.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.ProjectInitTask)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.ProjectInitTask();
            if (object.metadata != null) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.ProjectInitTask.metadata: object expected");
                message.metadata = $root.documentation.TaskMetadata.fromObject(object.metadata, long + 1);
            }
            if (object.projectId != null)
                message.projectId = String(object.projectId);
            if (object.ownerId != null)
                message.ownerId = String(object.ownerId);
            if (object.name != null)
                message.name = String(object.name);
            if (object.repos) {
                if (!Array.isArray(object.repos))
                    throw TypeError(".documentation.ProjectInitTask.repos: array expected");
                message.repos = [];
                for (var i = 0; i < object.repos.length; ++i) {
                    if (typeof object.repos[i] !== "object")
                        throw TypeError(".documentation.ProjectInitTask.repos: object expected");
                    message.repos[i] = $root.documentation.InitRepository.fromObject(object.repos[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a ProjectInitTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {documentation.ProjectInitTask} message ProjectInitTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProjectInitTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.repos = [];
            if (options.defaults) {
                object.metadata = null;
                object.projectId = "";
                object.ownerId = "";
            }
            if (message.metadata != null && message.hasOwnProperty("metadata"))
                object.metadata = $root.documentation.TaskMetadata.toObject(message.metadata, options);
            if (message.projectId != null && message.hasOwnProperty("projectId"))
                object.projectId = message.projectId;
            if (message.ownerId != null && message.hasOwnProperty("ownerId"))
                object.ownerId = message.ownerId;
            if (message.name != null && message.hasOwnProperty("name")) {
                object.name = message.name;
                if (options.oneofs)
                    object._name = "name";
            }
            if (message.repos && message.repos.length) {
                object.repos = [];
                for (var j = 0; j < message.repos.length; ++j)
                    object.repos[j] = $root.documentation.InitRepository.toObject(message.repos[j], options);
            }
            return object;
        };

        /**
         * Converts this ProjectInitTask to JSON.
         * @function toJSON
         * @memberof documentation.ProjectInitTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProjectInitTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ProjectInitTask
         * @function getTypeUrl
         * @memberof documentation.ProjectInitTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ProjectInitTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ProjectInitTask";
        };

        return ProjectInitTask;
    })();

    documentation.TaskWrapper = (function() {

        /**
         * Properties of a TaskWrapper.
         * @memberof documentation
         * @interface ITaskWrapper
         * @property {documentation.IInitializeTask|null} [initializeTask] TaskWrapper initializeTask
         * @property {documentation.IUpdateTask|null} [updateTask] TaskWrapper updateTask
         * @property {documentation.IProjectInitTask|null} [projectInitTask] TaskWrapper projectInitTask
         * @property {documentation.IMultiAgentTask|null} [multiAgentTask] TaskWrapper multiAgentTask
         * @property {documentation.IDeleteTask|null} [deleteTask] TaskWrapper deleteTask
         * @property {number|null} [retryCount] TaskWrapper retryCount
         * @property {google.protobuf.ITimestamp|null} [firstAttemptAt] TaskWrapper firstAttemptAt
         * @property {string|null} [deadLetterReason] TaskWrapper deadLetterReason
         * @property {string|null} [projectId] TaskWrapper projectId
         */

        /**
         * Constructs a new TaskWrapper.
         * @memberof documentation
         * @classdesc Represents a TaskWrapper.
         * @implements ITaskWrapper
         * @constructor
         * @param {documentation.ITaskWrapper=} [properties] Properties to set
         */
        function TaskWrapper(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskWrapper initializeTask.
         * @member {documentation.IInitializeTask|null|undefined} initializeTask
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.initializeTask = null;

        /**
         * TaskWrapper updateTask.
         * @member {documentation.IUpdateTask|null|undefined} updateTask
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.updateTask = null;

        /**
         * TaskWrapper projectInitTask.
         * @member {documentation.IProjectInitTask|null|undefined} projectInitTask
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.projectInitTask = null;

        /**
         * TaskWrapper multiAgentTask.
         * @member {documentation.IMultiAgentTask|null|undefined} multiAgentTask
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.multiAgentTask = null;

        /**
         * TaskWrapper deleteTask.
         * @member {documentation.IDeleteTask|null|undefined} deleteTask
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.deleteTask = null;

        /**
         * TaskWrapper retryCount.
         * @member {number} retryCount
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.retryCount = 0;

        /**
         * TaskWrapper firstAttemptAt.
         * @member {google.protobuf.ITimestamp|null|undefined} firstAttemptAt
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.firstAttemptAt = null;

        /**
         * TaskWrapper deadLetterReason.
         * @member {string} deadLetterReason
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.deadLetterReason = "";

        /**
         * TaskWrapper projectId.
         * @member {string} projectId
         * @memberof documentation.TaskWrapper
         * @instance
         */
        TaskWrapper.prototype.projectId = "";

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        /**
         * TaskWrapper task.
         * @member {"initializeTask"|"updateTask"|"projectInitTask"|"multiAgentTask"|"deleteTask"|undefined} task
         * @memberof documentation.TaskWrapper
         * @instance
         */
        Object.defineProperty(TaskWrapper.prototype, "task", {
            get: $util.oneOfGetter($oneOfFields = ["initializeTask", "updateTask", "projectInitTask", "multiAgentTask", "deleteTask"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new TaskWrapper instance using the specified properties.
         * @function create
         * @memberof documentation.TaskWrapper
         * @static
         * @param {documentation.ITaskWrapper=} [properties] Properties to set
         * @returns {documentation.TaskWrapper} TaskWrapper instance
         */
        TaskWrapper.create = function create(properties) {
            return new TaskWrapper(properties);
        };

        /**
         * Encodes the specified TaskWrapper message. Does not implicitly {@link documentation.TaskWrapper.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskWrapper
         * @static
         * @param {documentation.ITaskWrapper} message TaskWrapper message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskWrapper.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.initializeTask != null && Object.hasOwnProperty.call(message, "initializeTask"))
                $root.documentation.InitializeTask.encode(message.initializeTask, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.updateTask != null && Object.hasOwnProperty.call(message, "updateTask"))
                $root.documentation.UpdateTask.encode(message.updateTask, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.retryCount != null && Object.hasOwnProperty.call(message, "retryCount"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.retryCount);
            if (message.firstAttemptAt != null && Object.hasOwnProperty.call(message, "firstAttemptAt"))
                $root.google.protobuf.Timestamp.encode(message.firstAttemptAt, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.deadLetterReason != null && Object.hasOwnProperty.call(message, "deadLetterReason"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.deadLetterReason);
            if (message.projectInitTask != null && Object.hasOwnProperty.call(message, "projectInitTask"))
                $root.documentation.ProjectInitTask.encode(message.projectInitTask, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.multiAgentTask != null && Object.hasOwnProperty.call(message, "multiAgentTask"))
                $root.documentation.MultiAgentTask.encode(message.multiAgentTask, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.projectId != null && Object.hasOwnProperty.call(message, "projectId"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.projectId);
            if (message.deleteTask != null && Object.hasOwnProperty.call(message, "deleteTask"))
                $root.documentation.DeleteTask.encode(message.deleteTask, writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TaskWrapper message, length delimited. Does not implicitly {@link documentation.TaskWrapper.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskWrapper
         * @static
         * @param {documentation.ITaskWrapper} message TaskWrapper message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskWrapper.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskWrapper message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskWrapper
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskWrapper} TaskWrapper
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskWrapper.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskWrapper();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.initializeTask = $root.documentation.InitializeTask.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.updateTask = $root.documentation.UpdateTask.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.projectInitTask = $root.documentation.ProjectInitTask.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.multiAgentTask = $root.documentation.MultiAgentTask.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 9: {
                        message.deleteTask = $root.documentation.DeleteTask.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.retryCount = reader.int32();
                        break;
                    }
                case 4: {
                        message.firstAttemptAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.deadLetterReason = reader.string();
                        break;
                    }
                case 8: {
                        message.projectId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskWrapper message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskWrapper
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskWrapper} TaskWrapper
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskWrapper.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskWrapper message.
         * @function verify
         * @memberof documentation.TaskWrapper
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskWrapper.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.initializeTask != null && message.hasOwnProperty("initializeTask")) {
                properties.task = 1;
                {
                    var error = $root.documentation.InitializeTask.verify(message.initializeTask, long + 1);
                    if (error)
                        return "initializeTask." + error;
                }
            }
            if (message.updateTask != null && message.hasOwnProperty("updateTask")) {
                if (properties.task === 1)
                    return "task: multiple values";
                properties.task = 1;
                {
                    var error = $root.documentation.UpdateTask.verify(message.updateTask, long + 1);
                    if (error)
                        return "updateTask." + error;
                }
            }
            if (message.projectInitTask != null && message.hasOwnProperty("projectInitTask")) {
                if (properties.task === 1)
                    return "task: multiple values";
                properties.task = 1;
                {
                    var error = $root.documentation.ProjectInitTask.verify(message.projectInitTask, long + 1);
                    if (error)
                        return "projectInitTask." + error;
                }
            }
            if (message.multiAgentTask != null && message.hasOwnProperty("multiAgentTask")) {
                if (properties.task === 1)
                    return "task: multiple values";
                properties.task = 1;
                {
                    var error = $root.documentation.MultiAgentTask.verify(message.multiAgentTask, long + 1);
                    if (error)
                        return "multiAgentTask." + error;
                }
            }
            if (message.deleteTask != null && message.hasOwnProperty("deleteTask")) {
                if (properties.task === 1)
                    return "task: multiple values";
                properties.task = 1;
                {
                    var error = $root.documentation.DeleteTask.verify(message.deleteTask, long + 1);
                    if (error)
                        return "deleteTask." + error;
                }
            }
            if (message.retryCount != null && message.hasOwnProperty("retryCount"))
                if (!$util.isInteger(message.retryCount))
                    return "retryCount: integer expected";
            if (message.firstAttemptAt != null && message.hasOwnProperty("firstAttemptAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.firstAttemptAt, long + 1);
                if (error)
                    return "firstAttemptAt." + error;
            }
            if (message.deadLetterReason != null && message.hasOwnProperty("deadLetterReason"))
                if (!$util.isString(message.deadLetterReason))
                    return "deadLetterReason: string expected";
            if (message.projectId != null && message.hasOwnProperty("projectId"))
                if (!$util.isString(message.projectId))
                    return "projectId: string expected";
            return null;
        };

        /**
         * Creates a TaskWrapper message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskWrapper
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskWrapper} TaskWrapper
         */
        TaskWrapper.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.TaskWrapper)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.TaskWrapper();
            if (object.initializeTask != null) {
                if (typeof object.initializeTask !== "object")
                    throw TypeError(".documentation.TaskWrapper.initializeTask: object expected");
                message.initializeTask = $root.documentation.InitializeTask.fromObject(object.initializeTask, long + 1);
            }
            if (object.updateTask != null) {
                if (typeof object.updateTask !== "object")
                    throw TypeError(".documentation.TaskWrapper.updateTask: object expected");
                message.updateTask = $root.documentation.UpdateTask.fromObject(object.updateTask, long + 1);
            }
            if (object.projectInitTask != null) {
                if (typeof object.projectInitTask !== "object")
                    throw TypeError(".documentation.TaskWrapper.projectInitTask: object expected");
                message.projectInitTask = $root.documentation.ProjectInitTask.fromObject(object.projectInitTask, long + 1);
            }
            if (object.multiAgentTask != null) {
                if (typeof object.multiAgentTask !== "object")
                    throw TypeError(".documentation.TaskWrapper.multiAgentTask: object expected");
                message.multiAgentTask = $root.documentation.MultiAgentTask.fromObject(object.multiAgentTask, long + 1);
            }
            if (object.deleteTask != null) {
                if (typeof object.deleteTask !== "object")
                    throw TypeError(".documentation.TaskWrapper.deleteTask: object expected");
                message.deleteTask = $root.documentation.DeleteTask.fromObject(object.deleteTask, long + 1);
            }
            if (object.retryCount != null)
                message.retryCount = object.retryCount | 0;
            if (object.firstAttemptAt != null) {
                if (typeof object.firstAttemptAt !== "object")
                    throw TypeError(".documentation.TaskWrapper.firstAttemptAt: object expected");
                message.firstAttemptAt = $root.google.protobuf.Timestamp.fromObject(object.firstAttemptAt, long + 1);
            }
            if (object.deadLetterReason != null)
                message.deadLetterReason = String(object.deadLetterReason);
            if (object.projectId != null)
                message.projectId = String(object.projectId);
            return message;
        };

        /**
         * Creates a plain object from a TaskWrapper message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskWrapper
         * @static
         * @param {documentation.TaskWrapper} message TaskWrapper
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskWrapper.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.retryCount = 0;
                object.firstAttemptAt = null;
                object.deadLetterReason = "";
                object.projectId = "";
            }
            if (message.initializeTask != null && message.hasOwnProperty("initializeTask")) {
                object.initializeTask = $root.documentation.InitializeTask.toObject(message.initializeTask, options);
                if (options.oneofs)
                    object.task = "initializeTask";
            }
            if (message.updateTask != null && message.hasOwnProperty("updateTask")) {
                object.updateTask = $root.documentation.UpdateTask.toObject(message.updateTask, options);
                if (options.oneofs)
                    object.task = "updateTask";
            }
            if (message.retryCount != null && message.hasOwnProperty("retryCount"))
                object.retryCount = message.retryCount;
            if (message.firstAttemptAt != null && message.hasOwnProperty("firstAttemptAt"))
                object.firstAttemptAt = $root.google.protobuf.Timestamp.toObject(message.firstAttemptAt, options);
            if (message.deadLetterReason != null && message.hasOwnProperty("deadLetterReason"))
                object.deadLetterReason = message.deadLetterReason;
            if (message.projectInitTask != null && message.hasOwnProperty("projectInitTask")) {
                object.projectInitTask = $root.documentation.ProjectInitTask.toObject(message.projectInitTask, options);
                if (options.oneofs)
                    object.task = "projectInitTask";
            }
            if (message.multiAgentTask != null && message.hasOwnProperty("multiAgentTask")) {
                object.multiAgentTask = $root.documentation.MultiAgentTask.toObject(message.multiAgentTask, options);
                if (options.oneofs)
                    object.task = "multiAgentTask";
            }
            if (message.projectId != null && message.hasOwnProperty("projectId"))
                object.projectId = message.projectId;
            if (message.deleteTask != null && message.hasOwnProperty("deleteTask")) {
                object.deleteTask = $root.documentation.DeleteTask.toObject(message.deleteTask, options);
                if (options.oneofs)
                    object.task = "deleteTask";
            }
            return object;
        };

        /**
         * Converts this TaskWrapper to JSON.
         * @function toJSON
         * @memberof documentation.TaskWrapper
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskWrapper.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskWrapper
         * @function getTypeUrl
         * @memberof documentation.TaskWrapper
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskWrapper.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskWrapper";
        };

        return TaskWrapper;
    })();

    documentation.ValidationFeedback = (function() {

        /**
         * Properties of a ValidationFeedback.
         * @memberof documentation
         * @interface IValidationFeedback
         * @property {string|null} [rubricName] ValidationFeedback rubricName
         * @property {number|null} [score] ValidationFeedback score
         * @property {string|null} [critique] ValidationFeedback critique
         * @property {boolean|null} [passed] ValidationFeedback passed
         */

        /**
         * Constructs a new ValidationFeedback.
         * @memberof documentation
         * @classdesc Represents a ValidationFeedback.
         * @implements IValidationFeedback
         * @constructor
         * @param {documentation.IValidationFeedback=} [properties] Properties to set
         */
        function ValidationFeedback(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ValidationFeedback rubricName.
         * @member {string} rubricName
         * @memberof documentation.ValidationFeedback
         * @instance
         */
        ValidationFeedback.prototype.rubricName = "";

        /**
         * ValidationFeedback score.
         * @member {number} score
         * @memberof documentation.ValidationFeedback
         * @instance
         */
        ValidationFeedback.prototype.score = 0;

        /**
         * ValidationFeedback critique.
         * @member {string} critique
         * @memberof documentation.ValidationFeedback
         * @instance
         */
        ValidationFeedback.prototype.critique = "";

        /**
         * ValidationFeedback passed.
         * @member {boolean} passed
         * @memberof documentation.ValidationFeedback
         * @instance
         */
        ValidationFeedback.prototype.passed = false;

        /**
         * Creates a new ValidationFeedback instance using the specified properties.
         * @function create
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {documentation.IValidationFeedback=} [properties] Properties to set
         * @returns {documentation.ValidationFeedback} ValidationFeedback instance
         */
        ValidationFeedback.create = function create(properties) {
            return new ValidationFeedback(properties);
        };

        /**
         * Encodes the specified ValidationFeedback message. Does not implicitly {@link documentation.ValidationFeedback.verify|verify} messages.
         * @function encode
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {documentation.IValidationFeedback} message ValidationFeedback message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ValidationFeedback.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.rubricName != null && Object.hasOwnProperty.call(message, "rubricName"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.rubricName);
            if (message.score != null && Object.hasOwnProperty.call(message, "score"))
                writer.uint32(/* id 2, wireType 5 =*/21).float(message.score);
            if (message.critique != null && Object.hasOwnProperty.call(message, "critique"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.critique);
            if (message.passed != null && Object.hasOwnProperty.call(message, "passed"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.passed);
            return writer;
        };

        /**
         * Encodes the specified ValidationFeedback message, length delimited. Does not implicitly {@link documentation.ValidationFeedback.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {documentation.IValidationFeedback} message ValidationFeedback message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ValidationFeedback.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a ValidationFeedback message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ValidationFeedback} ValidationFeedback
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ValidationFeedback.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ValidationFeedback();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.rubricName = reader.string();
                        break;
                    }
                case 2: {
                        message.score = reader.float();
                        break;
                    }
                case 3: {
                        message.critique = reader.string();
                        break;
                    }
                case 4: {
                        message.passed = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a ValidationFeedback message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ValidationFeedback} ValidationFeedback
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ValidationFeedback.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ValidationFeedback message.
         * @function verify
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ValidationFeedback.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.rubricName != null && message.hasOwnProperty("rubricName"))
                if (!$util.isString(message.rubricName))
                    return "rubricName: string expected";
            if (message.score != null && message.hasOwnProperty("score"))
                if (typeof message.score !== "number")
                    return "score: number expected";
            if (message.critique != null && message.hasOwnProperty("critique"))
                if (!$util.isString(message.critique))
                    return "critique: string expected";
            if (message.passed != null && message.hasOwnProperty("passed"))
                if (typeof message.passed !== "boolean")
                    return "passed: boolean expected";
            return null;
        };

        /**
         * Creates a ValidationFeedback message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ValidationFeedback} ValidationFeedback
         */
        ValidationFeedback.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.ValidationFeedback)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.ValidationFeedback();
            if (object.rubricName != null)
                message.rubricName = String(object.rubricName);
            if (object.score != null)
                message.score = Number(object.score);
            if (object.critique != null)
                message.critique = String(object.critique);
            if (object.passed != null)
                message.passed = Boolean(object.passed);
            return message;
        };

        /**
         * Creates a plain object from a ValidationFeedback message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {documentation.ValidationFeedback} message ValidationFeedback
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ValidationFeedback.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.rubricName = "";
                object.score = 0;
                object.critique = "";
                object.passed = false;
            }
            if (message.rubricName != null && message.hasOwnProperty("rubricName"))
                object.rubricName = message.rubricName;
            if (message.score != null && message.hasOwnProperty("score"))
                object.score = options.json && !isFinite(message.score) ? String(message.score) : message.score;
            if (message.critique != null && message.hasOwnProperty("critique"))
                object.critique = message.critique;
            if (message.passed != null && message.hasOwnProperty("passed"))
                object.passed = message.passed;
            return object;
        };

        /**
         * Converts this ValidationFeedback to JSON.
         * @function toJSON
         * @memberof documentation.ValidationFeedback
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ValidationFeedback.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ValidationFeedback
         * @function getTypeUrl
         * @memberof documentation.ValidationFeedback
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ValidationFeedback.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ValidationFeedback";
        };

        return ValidationFeedback;
    })();

    documentation.DocumentationFile = (function() {

        /**
         * Properties of a DocumentationFile.
         * @memberof documentation
         * @interface IDocumentationFile
         * @property {string|null} [path] DocumentationFile path
         * @property {string|null} [content] DocumentationFile content
         * @property {documentation.OutputFormat|null} [format] DocumentationFile format
         * @property {documentation.DocumentationType|null} [docType] DocumentationFile docType
         * @property {boolean|null} [isMainReadme] DocumentationFile isMainReadme
         * @property {Object.<string,string>|null} [metadata] DocumentationFile metadata
         * @property {Array.<documentation.IValidationFeedback>|null} [validationResults] DocumentationFile validationResults
         * @property {Array.<string>|null} [warnings] DocumentationFile warnings
         */

        /**
         * Constructs a new DocumentationFile.
         * @memberof documentation
         * @classdesc Represents a DocumentationFile.
         * @implements IDocumentationFile
         * @constructor
         * @param {documentation.IDocumentationFile=} [properties] Properties to set
         */
        function DocumentationFile(properties) {
            this.metadata = {};
            this.validationResults = [];
            this.warnings = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DocumentationFile path.
         * @member {string} path
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.path = "";

        /**
         * DocumentationFile content.
         * @member {string} content
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.content = "";

        /**
         * DocumentationFile format.
         * @member {documentation.OutputFormat} format
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.format = 0;

        /**
         * DocumentationFile docType.
         * @member {documentation.DocumentationType} docType
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.docType = 0;

        /**
         * DocumentationFile isMainReadme.
         * @member {boolean} isMainReadme
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.isMainReadme = false;

        /**
         * DocumentationFile metadata.
         * @member {Object.<string,string>} metadata
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.metadata = $util.emptyObject;

        /**
         * DocumentationFile validationResults.
         * @member {Array.<documentation.IValidationFeedback>} validationResults
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.validationResults = $util.emptyArray;

        /**
         * DocumentationFile warnings.
         * @member {Array.<string>} warnings
         * @memberof documentation.DocumentationFile
         * @instance
         */
        DocumentationFile.prototype.warnings = $util.emptyArray;

        /**
         * Creates a new DocumentationFile instance using the specified properties.
         * @function create
         * @memberof documentation.DocumentationFile
         * @static
         * @param {documentation.IDocumentationFile=} [properties] Properties to set
         * @returns {documentation.DocumentationFile} DocumentationFile instance
         */
        DocumentationFile.create = function create(properties) {
            return new DocumentationFile(properties);
        };

        /**
         * Encodes the specified DocumentationFile message. Does not implicitly {@link documentation.DocumentationFile.verify|verify} messages.
         * @function encode
         * @memberof documentation.DocumentationFile
         * @static
         * @param {documentation.IDocumentationFile} message DocumentationFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DocumentationFile.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            if (message.format != null && Object.hasOwnProperty.call(message, "format"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.format);
            if (message.docType != null && Object.hasOwnProperty.call(message, "docType"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.docType);
            if (message.isMainReadme != null && Object.hasOwnProperty.call(message, "isMainReadme"))
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.isMainReadme);
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                for (var keys = Object.keys(message.metadata), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.metadata[keys[i]]).ldelim();
            if (message.validationResults != null && message.validationResults.length)
                for (var i = 0; i < message.validationResults.length; ++i)
                    $root.documentation.ValidationFeedback.encode(message.validationResults[i], writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            if (message.warnings != null && message.warnings.length)
                for (var i = 0; i < message.warnings.length; ++i)
                    writer.uint32(/* id 8, wireType 2 =*/66).string(message.warnings[i]);
            return writer;
        };

        /**
         * Encodes the specified DocumentationFile message, length delimited. Does not implicitly {@link documentation.DocumentationFile.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.DocumentationFile
         * @static
         * @param {documentation.IDocumentationFile} message DocumentationFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DocumentationFile.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DocumentationFile message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.DocumentationFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.DocumentationFile} DocumentationFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DocumentationFile.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.DocumentationFile(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                case 3: {
                        message.format = reader.int32();
                        break;
                    }
                case 4: {
                        message.docType = reader.int32();
                        break;
                    }
                case 5: {
                        message.isMainReadme = reader.bool();
                        break;
                    }
                case 6: {
                        if (message.metadata === $util.emptyObject)
                            message.metadata = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.metadata, key);
                        message.metadata[key] = value;
                        break;
                    }
                case 7: {
                        if (!(message.validationResults && message.validationResults.length))
                            message.validationResults = [];
                        message.validationResults.push($root.documentation.ValidationFeedback.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 8: {
                        if (!(message.warnings && message.warnings.length))
                            message.warnings = [];
                        message.warnings.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DocumentationFile message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.DocumentationFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.DocumentationFile} DocumentationFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DocumentationFile.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DocumentationFile message.
         * @function verify
         * @memberof documentation.DocumentationFile
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DocumentationFile.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.format != null && message.hasOwnProperty("format"))
                switch (message.format) {
                default:
                    return "format: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                case 7:
                case 8:
                    break;
                }
            if (message.docType != null && message.hasOwnProperty("docType"))
                switch (message.docType) {
                default:
                    return "docType: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.isMainReadme != null && message.hasOwnProperty("isMainReadme"))
                if (typeof message.isMainReadme !== "boolean")
                    return "isMainReadme: boolean expected";
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                if (!$util.isObject(message.metadata))
                    return "metadata: object expected";
                var key = Object.keys(message.metadata);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.metadata[key[i]]))
                        return "metadata: string{k:string} expected";
            }
            if (message.validationResults != null && message.hasOwnProperty("validationResults")) {
                if (!Array.isArray(message.validationResults))
                    return "validationResults: array expected";
                for (var i = 0; i < message.validationResults.length; ++i) {
                    var error = $root.documentation.ValidationFeedback.verify(message.validationResults[i], long + 1);
                    if (error)
                        return "validationResults." + error;
                }
            }
            if (message.warnings != null && message.hasOwnProperty("warnings")) {
                if (!Array.isArray(message.warnings))
                    return "warnings: array expected";
                for (var i = 0; i < message.warnings.length; ++i)
                    if (!$util.isString(message.warnings[i]))
                        return "warnings: string[] expected";
            }
            return null;
        };

        /**
         * Creates a DocumentationFile message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.DocumentationFile
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.DocumentationFile} DocumentationFile
         */
        DocumentationFile.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.DocumentationFile)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.DocumentationFile();
            if (object.path != null)
                message.path = String(object.path);
            if (object.content != null)
                message.content = String(object.content);
            switch (object.format) {
            default:
                if (typeof object.format === "number") {
                    message.format = object.format;
                    break;
                }
                break;
            case "MARKDOWN":
            case 0:
                message.format = 0;
                break;
            case "ASCIIDOC":
            case 1:
                message.format = 1;
                break;
            case "RESTRUCTURED_TEXT":
            case 2:
                message.format = 2;
                break;
            case "HTML":
            case 3:
                message.format = 3;
                break;
            case "PDF":
            case 4:
                message.format = 4;
                break;
            case "MERMAID":
            case 5:
                message.format = 5;
                break;
            case "PLANTUML":
            case 6:
                message.format = 6;
                break;
            case "YAML":
            case 7:
                message.format = 7;
                break;
            case "CODE":
            case 8:
                message.format = 8;
                break;
            }
            switch (object.docType) {
            default:
                if (typeof object.docType === "number") {
                    message.docType = object.docType;
                    break;
                }
                break;
            case "README":
            case 0:
                message.docType = 0;
                break;
            case "API_REFERENCE":
            case 1:
                message.docType = 1;
                break;
            case "DIAGRAM":
            case 2:
                message.docType = 2;
                break;
            case "CHANGELOG":
            case 3:
                message.docType = 3;
                break;
            case "CODE_FILE":
            case 4:
                message.docType = 4;
                break;
            }
            if (object.isMainReadme != null)
                message.isMainReadme = Boolean(object.isMainReadme);
            if (object.metadata) {
                if (typeof object.metadata !== "object")
                    throw TypeError(".documentation.DocumentationFile.metadata: object expected");
                message.metadata = {};
                for (var keys = Object.keys(object.metadata), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.metadata, keys[i]);
                    message.metadata[keys[i]] = String(object.metadata[keys[i]]);
                }
            }
            if (object.validationResults) {
                if (!Array.isArray(object.validationResults))
                    throw TypeError(".documentation.DocumentationFile.validationResults: array expected");
                message.validationResults = [];
                for (var i = 0; i < object.validationResults.length; ++i) {
                    if (typeof object.validationResults[i] !== "object")
                        throw TypeError(".documentation.DocumentationFile.validationResults: object expected");
                    message.validationResults[i] = $root.documentation.ValidationFeedback.fromObject(object.validationResults[i], long + 1);
                }
            }
            if (object.warnings) {
                if (!Array.isArray(object.warnings))
                    throw TypeError(".documentation.DocumentationFile.warnings: array expected");
                message.warnings = [];
                for (var i = 0; i < object.warnings.length; ++i)
                    message.warnings[i] = String(object.warnings[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a DocumentationFile message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.DocumentationFile
         * @static
         * @param {documentation.DocumentationFile} message DocumentationFile
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DocumentationFile.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.validationResults = [];
                object.warnings = [];
            }
            if (options.objects || options.defaults)
                object.metadata = {};
            if (options.defaults) {
                object.path = "";
                object.content = "";
                object.format = options.enums === String ? "MARKDOWN" : 0;
                object.docType = options.enums === String ? "README" : 0;
                object.isMainReadme = false;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.format != null && message.hasOwnProperty("format"))
                object.format = options.enums === String ? $root.documentation.OutputFormat[message.format] === undefined ? message.format : $root.documentation.OutputFormat[message.format] : message.format;
            if (message.docType != null && message.hasOwnProperty("docType"))
                object.docType = options.enums === String ? $root.documentation.DocumentationType[message.docType] === undefined ? message.docType : $root.documentation.DocumentationType[message.docType] : message.docType;
            if (message.isMainReadme != null && message.hasOwnProperty("isMainReadme"))
                object.isMainReadme = message.isMainReadme;
            var keys2;
            if (message.metadata && (keys2 = Object.keys(message.metadata)).length) {
                object.metadata = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.metadata, keys2[j]);
                    object.metadata[keys2[j]] = message.metadata[keys2[j]];
                }
            }
            if (message.validationResults && message.validationResults.length) {
                object.validationResults = [];
                for (var j = 0; j < message.validationResults.length; ++j)
                    object.validationResults[j] = $root.documentation.ValidationFeedback.toObject(message.validationResults[j], options);
            }
            if (message.warnings && message.warnings.length) {
                object.warnings = [];
                for (var j = 0; j < message.warnings.length; ++j)
                    object.warnings[j] = message.warnings[j];
            }
            return object;
        };

        /**
         * Converts this DocumentationFile to JSON.
         * @function toJSON
         * @memberof documentation.DocumentationFile
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DocumentationFile.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for DocumentationFile
         * @function getTypeUrl
         * @memberof documentation.DocumentationFile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        DocumentationFile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.DocumentationFile";
        };

        return DocumentationFile;
    })();

    documentation.GenerationStats = (function() {

        /**
         * Properties of a GenerationStats.
         * @memberof documentation
         * @interface IGenerationStats
         * @property {number|null} [totalFiles] GenerationStats totalFiles
         * @property {number|null} [totalTokens] GenerationStats totalTokens
         * @property {number|null} [apiCalls] GenerationStats apiCalls
         * @property {number|null} [processingTimeSeconds] GenerationStats processingTimeSeconds
         * @property {Array.<string>|null} [modelsUsed] GenerationStats modelsUsed
         * @property {Object.<string,number>|null} [tokenUsage] GenerationStats tokenUsage
         */

        /**
         * Constructs a new GenerationStats.
         * @memberof documentation
         * @classdesc Represents a GenerationStats.
         * @implements IGenerationStats
         * @constructor
         * @param {documentation.IGenerationStats=} [properties] Properties to set
         */
        function GenerationStats(properties) {
            this.modelsUsed = [];
            this.tokenUsage = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * GenerationStats totalFiles.
         * @member {number} totalFiles
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.totalFiles = 0;

        /**
         * GenerationStats totalTokens.
         * @member {number} totalTokens
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.totalTokens = 0;

        /**
         * GenerationStats apiCalls.
         * @member {number} apiCalls
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.apiCalls = 0;

        /**
         * GenerationStats processingTimeSeconds.
         * @member {number} processingTimeSeconds
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.processingTimeSeconds = 0;

        /**
         * GenerationStats modelsUsed.
         * @member {Array.<string>} modelsUsed
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.modelsUsed = $util.emptyArray;

        /**
         * GenerationStats tokenUsage.
         * @member {Object.<string,number>} tokenUsage
         * @memberof documentation.GenerationStats
         * @instance
         */
        GenerationStats.prototype.tokenUsage = $util.emptyObject;

        /**
         * Creates a new GenerationStats instance using the specified properties.
         * @function create
         * @memberof documentation.GenerationStats
         * @static
         * @param {documentation.IGenerationStats=} [properties] Properties to set
         * @returns {documentation.GenerationStats} GenerationStats instance
         */
        GenerationStats.create = function create(properties) {
            return new GenerationStats(properties);
        };

        /**
         * Encodes the specified GenerationStats message. Does not implicitly {@link documentation.GenerationStats.verify|verify} messages.
         * @function encode
         * @memberof documentation.GenerationStats
         * @static
         * @param {documentation.IGenerationStats} message GenerationStats message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GenerationStats.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.totalFiles != null && Object.hasOwnProperty.call(message, "totalFiles"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.totalFiles);
            if (message.totalTokens != null && Object.hasOwnProperty.call(message, "totalTokens"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.totalTokens);
            if (message.apiCalls != null && Object.hasOwnProperty.call(message, "apiCalls"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.apiCalls);
            if (message.processingTimeSeconds != null && Object.hasOwnProperty.call(message, "processingTimeSeconds"))
                writer.uint32(/* id 4, wireType 1 =*/33).double(message.processingTimeSeconds);
            if (message.modelsUsed != null && message.modelsUsed.length)
                for (var i = 0; i < message.modelsUsed.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.modelsUsed[i]);
            if (message.tokenUsage != null && Object.hasOwnProperty.call(message, "tokenUsage"))
                for (var keys = Object.keys(message.tokenUsage), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 0 =*/16).int32(message.tokenUsage[keys[i]]).ldelim();
            return writer;
        };

        /**
         * Encodes the specified GenerationStats message, length delimited. Does not implicitly {@link documentation.GenerationStats.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.GenerationStats
         * @static
         * @param {documentation.IGenerationStats} message GenerationStats message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        GenerationStats.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a GenerationStats message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.GenerationStats
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.GenerationStats} GenerationStats
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GenerationStats.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.GenerationStats(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.totalFiles = reader.int32();
                        break;
                    }
                case 2: {
                        message.totalTokens = reader.int32();
                        break;
                    }
                case 3: {
                        message.apiCalls = reader.int32();
                        break;
                    }
                case 4: {
                        message.processingTimeSeconds = reader.double();
                        break;
                    }
                case 5: {
                        if (!(message.modelsUsed && message.modelsUsed.length))
                            message.modelsUsed = [];
                        message.modelsUsed.push(reader.string());
                        break;
                    }
                case 6: {
                        if (message.tokenUsage === $util.emptyObject)
                            message.tokenUsage = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = 0;
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.int32();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.tokenUsage, key);
                        message.tokenUsage[key] = value;
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a GenerationStats message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.GenerationStats
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.GenerationStats} GenerationStats
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        GenerationStats.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a GenerationStats message.
         * @function verify
         * @memberof documentation.GenerationStats
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        GenerationStats.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.totalFiles != null && message.hasOwnProperty("totalFiles"))
                if (!$util.isInteger(message.totalFiles))
                    return "totalFiles: integer expected";
            if (message.totalTokens != null && message.hasOwnProperty("totalTokens"))
                if (!$util.isInteger(message.totalTokens))
                    return "totalTokens: integer expected";
            if (message.apiCalls != null && message.hasOwnProperty("apiCalls"))
                if (!$util.isInteger(message.apiCalls))
                    return "apiCalls: integer expected";
            if (message.processingTimeSeconds != null && message.hasOwnProperty("processingTimeSeconds"))
                if (typeof message.processingTimeSeconds !== "number")
                    return "processingTimeSeconds: number expected";
            if (message.modelsUsed != null && message.hasOwnProperty("modelsUsed")) {
                if (!Array.isArray(message.modelsUsed))
                    return "modelsUsed: array expected";
                for (var i = 0; i < message.modelsUsed.length; ++i)
                    if (!$util.isString(message.modelsUsed[i]))
                        return "modelsUsed: string[] expected";
            }
            if (message.tokenUsage != null && message.hasOwnProperty("tokenUsage")) {
                if (!$util.isObject(message.tokenUsage))
                    return "tokenUsage: object expected";
                var key = Object.keys(message.tokenUsage);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isInteger(message.tokenUsage[key[i]]))
                        return "tokenUsage: integer{k:string} expected";
            }
            return null;
        };

        /**
         * Creates a GenerationStats message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.GenerationStats
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.GenerationStats} GenerationStats
         */
        GenerationStats.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.GenerationStats)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.GenerationStats();
            if (object.totalFiles != null)
                message.totalFiles = object.totalFiles | 0;
            if (object.totalTokens != null)
                message.totalTokens = object.totalTokens | 0;
            if (object.apiCalls != null)
                message.apiCalls = object.apiCalls | 0;
            if (object.processingTimeSeconds != null)
                message.processingTimeSeconds = Number(object.processingTimeSeconds);
            if (object.modelsUsed) {
                if (!Array.isArray(object.modelsUsed))
                    throw TypeError(".documentation.GenerationStats.modelsUsed: array expected");
                message.modelsUsed = [];
                for (var i = 0; i < object.modelsUsed.length; ++i)
                    message.modelsUsed[i] = String(object.modelsUsed[i]);
            }
            if (object.tokenUsage) {
                if (typeof object.tokenUsage !== "object")
                    throw TypeError(".documentation.GenerationStats.tokenUsage: object expected");
                message.tokenUsage = {};
                for (var keys = Object.keys(object.tokenUsage), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.tokenUsage, keys[i]);
                    message.tokenUsage[keys[i]] = object.tokenUsage[keys[i]] | 0;
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a GenerationStats message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.GenerationStats
         * @static
         * @param {documentation.GenerationStats} message GenerationStats
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        GenerationStats.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.modelsUsed = [];
            if (options.objects || options.defaults)
                object.tokenUsage = {};
            if (options.defaults) {
                object.totalFiles = 0;
                object.totalTokens = 0;
                object.apiCalls = 0;
                object.processingTimeSeconds = 0;
            }
            if (message.totalFiles != null && message.hasOwnProperty("totalFiles"))
                object.totalFiles = message.totalFiles;
            if (message.totalTokens != null && message.hasOwnProperty("totalTokens"))
                object.totalTokens = message.totalTokens;
            if (message.apiCalls != null && message.hasOwnProperty("apiCalls"))
                object.apiCalls = message.apiCalls;
            if (message.processingTimeSeconds != null && message.hasOwnProperty("processingTimeSeconds"))
                object.processingTimeSeconds = options.json && !isFinite(message.processingTimeSeconds) ? String(message.processingTimeSeconds) : message.processingTimeSeconds;
            if (message.modelsUsed && message.modelsUsed.length) {
                object.modelsUsed = [];
                for (var j = 0; j < message.modelsUsed.length; ++j)
                    object.modelsUsed[j] = message.modelsUsed[j];
            }
            var keys2;
            if (message.tokenUsage && (keys2 = Object.keys(message.tokenUsage)).length) {
                object.tokenUsage = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.tokenUsage, keys2[j]);
                    object.tokenUsage[keys2[j]] = message.tokenUsage[keys2[j]];
                }
            }
            return object;
        };

        /**
         * Converts this GenerationStats to JSON.
         * @function toJSON
         * @memberof documentation.GenerationStats
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        GenerationStats.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for GenerationStats
         * @function getTypeUrl
         * @memberof documentation.GenerationStats
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        GenerationStats.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.GenerationStats";
        };

        return GenerationStats;
    })();

    documentation.ErrorDetail = (function() {

        /**
         * Properties of an ErrorDetail.
         * @memberof documentation
         * @interface IErrorDetail
         * @property {string|null} [code] ErrorDetail code
         * @property {string|null} [message] ErrorDetail message
         * @property {string|null} [stackTrace] ErrorDetail stackTrace
         * @property {Object.<string,string>|null} [context] ErrorDetail context
         * @property {google.protobuf.ITimestamp|null} [occurredAt] ErrorDetail occurredAt
         */

        /**
         * Constructs a new ErrorDetail.
         * @memberof documentation
         * @classdesc Represents an ErrorDetail.
         * @implements IErrorDetail
         * @constructor
         * @param {documentation.IErrorDetail=} [properties] Properties to set
         */
        function ErrorDetail(properties) {
            this.context = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * ErrorDetail code.
         * @member {string} code
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.code = "";

        /**
         * ErrorDetail message.
         * @member {string} message
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.message = "";

        /**
         * ErrorDetail stackTrace.
         * @member {string|null|undefined} stackTrace
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.stackTrace = null;

        /**
         * ErrorDetail context.
         * @member {Object.<string,string>} context
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.context = $util.emptyObject;

        /**
         * ErrorDetail occurredAt.
         * @member {google.protobuf.ITimestamp|null|undefined} occurredAt
         * @memberof documentation.ErrorDetail
         * @instance
         */
        ErrorDetail.prototype.occurredAt = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(ErrorDetail.prototype, "_stackTrace", {
            get: $util.oneOfGetter($oneOfFields = ["stackTrace"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(ErrorDetail.prototype, "_occurredAt", {
            get: $util.oneOfGetter($oneOfFields = ["occurredAt"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new ErrorDetail instance using the specified properties.
         * @function create
         * @memberof documentation.ErrorDetail
         * @static
         * @param {documentation.IErrorDetail=} [properties] Properties to set
         * @returns {documentation.ErrorDetail} ErrorDetail instance
         */
        ErrorDetail.create = function create(properties) {
            return new ErrorDetail(properties);
        };

        /**
         * Encodes the specified ErrorDetail message. Does not implicitly {@link documentation.ErrorDetail.verify|verify} messages.
         * @function encode
         * @memberof documentation.ErrorDetail
         * @static
         * @param {documentation.IErrorDetail} message ErrorDetail message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ErrorDetail.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.code != null && Object.hasOwnProperty.call(message, "code"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.code);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            if (message.stackTrace != null && Object.hasOwnProperty.call(message, "stackTrace"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.stackTrace);
            if (message.context != null && Object.hasOwnProperty.call(message, "context"))
                for (var keys = Object.keys(message.context), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.context[keys[i]]).ldelim();
            if (message.occurredAt != null && Object.hasOwnProperty.call(message, "occurredAt"))
                $root.google.protobuf.Timestamp.encode(message.occurredAt, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified ErrorDetail message, length delimited. Does not implicitly {@link documentation.ErrorDetail.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.ErrorDetail
         * @static
         * @param {documentation.IErrorDetail} message ErrorDetail message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ErrorDetail.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an ErrorDetail message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.ErrorDetail
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.ErrorDetail} ErrorDetail
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ErrorDetail.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.ErrorDetail(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.code = reader.string();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                case 3: {
                        message.stackTrace = reader.string();
                        break;
                    }
                case 4: {
                        if (message.context === $util.emptyObject)
                            message.context = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.context, key);
                        message.context[key] = value;
                        break;
                    }
                case 5: {
                        message.occurredAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an ErrorDetail message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.ErrorDetail
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.ErrorDetail} ErrorDetail
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ErrorDetail.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ErrorDetail message.
         * @function verify
         * @memberof documentation.ErrorDetail
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ErrorDetail.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.code != null && message.hasOwnProperty("code"))
                if (!$util.isString(message.code))
                    return "code: string expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            if (message.stackTrace != null && message.hasOwnProperty("stackTrace")) {
                properties._stackTrace = 1;
                if (!$util.isString(message.stackTrace))
                    return "stackTrace: string expected";
            }
            if (message.context != null && message.hasOwnProperty("context")) {
                if (!$util.isObject(message.context))
                    return "context: object expected";
                var key = Object.keys(message.context);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.context[key[i]]))
                        return "context: string{k:string} expected";
            }
            if (message.occurredAt != null && message.hasOwnProperty("occurredAt")) {
                properties._occurredAt = 1;
                {
                    var error = $root.google.protobuf.Timestamp.verify(message.occurredAt, long + 1);
                    if (error)
                        return "occurredAt." + error;
                }
            }
            return null;
        };

        /**
         * Creates an ErrorDetail message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.ErrorDetail
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.ErrorDetail} ErrorDetail
         */
        ErrorDetail.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.ErrorDetail)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.ErrorDetail();
            if (object.code != null)
                message.code = String(object.code);
            if (object.message != null)
                message.message = String(object.message);
            if (object.stackTrace != null)
                message.stackTrace = String(object.stackTrace);
            if (object.context) {
                if (typeof object.context !== "object")
                    throw TypeError(".documentation.ErrorDetail.context: object expected");
                message.context = {};
                for (var keys = Object.keys(object.context), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.context, keys[i]);
                    message.context[keys[i]] = String(object.context[keys[i]]);
                }
            }
            if (object.occurredAt != null) {
                if (typeof object.occurredAt !== "object")
                    throw TypeError(".documentation.ErrorDetail.occurredAt: object expected");
                message.occurredAt = $root.google.protobuf.Timestamp.fromObject(object.occurredAt, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from an ErrorDetail message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.ErrorDetail
         * @static
         * @param {documentation.ErrorDetail} message ErrorDetail
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ErrorDetail.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.objects || options.defaults)
                object.context = {};
            if (options.defaults) {
                object.code = "";
                object.message = "";
            }
            if (message.code != null && message.hasOwnProperty("code"))
                object.code = message.code;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            if (message.stackTrace != null && message.hasOwnProperty("stackTrace")) {
                object.stackTrace = message.stackTrace;
                if (options.oneofs)
                    object._stackTrace = "stackTrace";
            }
            var keys2;
            if (message.context && (keys2 = Object.keys(message.context)).length) {
                object.context = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.context, keys2[j]);
                    object.context[keys2[j]] = message.context[keys2[j]];
                }
            }
            if (message.occurredAt != null && message.hasOwnProperty("occurredAt")) {
                object.occurredAt = $root.google.protobuf.Timestamp.toObject(message.occurredAt, options);
                if (options.oneofs)
                    object._occurredAt = "occurredAt";
            }
            return object;
        };

        /**
         * Converts this ErrorDetail to JSON.
         * @function toJSON
         * @memberof documentation.ErrorDetail
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ErrorDetail.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for ErrorDetail
         * @function getTypeUrl
         * @memberof documentation.ErrorDetail
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        ErrorDetail.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.ErrorDetail";
        };

        return ErrorDetail;
    })();

    /**
     * NodeKind enum.
     * @name documentation.NodeKind
     * @enum {number}
     * @property {number} REPOSITORY=0 REPOSITORY value
     * @property {number} FILE=1 FILE value
     * @property {number} MODULE=2 MODULE value
     * @property {number} CLASS=3 CLASS value
     * @property {number} INTERFACE=4 INTERFACE value
     * @property {number} FUNCTION=5 FUNCTION value
     * @property {number} ENDPOINT=6 ENDPOINT value
     * @property {number} CLUSTER=7 CLUSTER value
     */
    documentation.NodeKind = (function() {
        var valuesById = {}, values = Object.create(valuesById);
        values[valuesById[0] = "REPOSITORY"] = 0;
        values[valuesById[1] = "FILE"] = 1;
        values[valuesById[2] = "MODULE"] = 2;
        values[valuesById[3] = "CLASS"] = 3;
        values[valuesById[4] = "INTERFACE"] = 4;
        values[valuesById[5] = "FUNCTION"] = 5;
        values[valuesById[6] = "ENDPOINT"] = 6;
        values[valuesById[7] = "CLUSTER"] = 7;
        return values;
    })();

    documentation.SemanticSummary = (function() {

        /**
         * Properties of a SemanticSummary.
         * @memberof documentation
         * @interface ISemanticSummary
         * @property {string|null} [purpose] SemanticSummary purpose
         * @property {string|null} [featureDomain] SemanticSummary featureDomain
         * @property {number|null} [complexityScore] SemanticSummary complexityScore
         */

        /**
         * Constructs a new SemanticSummary.
         * @memberof documentation
         * @classdesc Represents a SemanticSummary.
         * @implements ISemanticSummary
         * @constructor
         * @param {documentation.ISemanticSummary=} [properties] Properties to set
         */
        function SemanticSummary(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * SemanticSummary purpose.
         * @member {string|null|undefined} purpose
         * @memberof documentation.SemanticSummary
         * @instance
         */
        SemanticSummary.prototype.purpose = null;

        /**
         * SemanticSummary featureDomain.
         * @member {string|null|undefined} featureDomain
         * @memberof documentation.SemanticSummary
         * @instance
         */
        SemanticSummary.prototype.featureDomain = null;

        /**
         * SemanticSummary complexityScore.
         * @member {number|null|undefined} complexityScore
         * @memberof documentation.SemanticSummary
         * @instance
         */
        SemanticSummary.prototype.complexityScore = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(SemanticSummary.prototype, "_purpose", {
            get: $util.oneOfGetter($oneOfFields = ["purpose"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(SemanticSummary.prototype, "_featureDomain", {
            get: $util.oneOfGetter($oneOfFields = ["featureDomain"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(SemanticSummary.prototype, "_complexityScore", {
            get: $util.oneOfGetter($oneOfFields = ["complexityScore"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new SemanticSummary instance using the specified properties.
         * @function create
         * @memberof documentation.SemanticSummary
         * @static
         * @param {documentation.ISemanticSummary=} [properties] Properties to set
         * @returns {documentation.SemanticSummary} SemanticSummary instance
         */
        SemanticSummary.create = function create(properties) {
            return new SemanticSummary(properties);
        };

        /**
         * Encodes the specified SemanticSummary message. Does not implicitly {@link documentation.SemanticSummary.verify|verify} messages.
         * @function encode
         * @memberof documentation.SemanticSummary
         * @static
         * @param {documentation.ISemanticSummary} message SemanticSummary message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SemanticSummary.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.purpose != null && Object.hasOwnProperty.call(message, "purpose"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.purpose);
            if (message.featureDomain != null && Object.hasOwnProperty.call(message, "featureDomain"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.featureDomain);
            if (message.complexityScore != null && Object.hasOwnProperty.call(message, "complexityScore"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.complexityScore);
            return writer;
        };

        /**
         * Encodes the specified SemanticSummary message, length delimited. Does not implicitly {@link documentation.SemanticSummary.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.SemanticSummary
         * @static
         * @param {documentation.ISemanticSummary} message SemanticSummary message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        SemanticSummary.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a SemanticSummary message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.SemanticSummary
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.SemanticSummary} SemanticSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SemanticSummary.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.SemanticSummary();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.purpose = reader.string();
                        break;
                    }
                case 2: {
                        message.featureDomain = reader.string();
                        break;
                    }
                case 3: {
                        message.complexityScore = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a SemanticSummary message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.SemanticSummary
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.SemanticSummary} SemanticSummary
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        SemanticSummary.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a SemanticSummary message.
         * @function verify
         * @memberof documentation.SemanticSummary
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        SemanticSummary.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.purpose != null && message.hasOwnProperty("purpose")) {
                properties._purpose = 1;
                if (!$util.isString(message.purpose))
                    return "purpose: string expected";
            }
            if (message.featureDomain != null && message.hasOwnProperty("featureDomain")) {
                properties._featureDomain = 1;
                if (!$util.isString(message.featureDomain))
                    return "featureDomain: string expected";
            }
            if (message.complexityScore != null && message.hasOwnProperty("complexityScore")) {
                properties._complexityScore = 1;
                if (!$util.isInteger(message.complexityScore))
                    return "complexityScore: integer expected";
            }
            return null;
        };

        /**
         * Creates a SemanticSummary message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.SemanticSummary
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.SemanticSummary} SemanticSummary
         */
        SemanticSummary.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.SemanticSummary)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.SemanticSummary();
            if (object.purpose != null)
                message.purpose = String(object.purpose);
            if (object.featureDomain != null)
                message.featureDomain = String(object.featureDomain);
            if (object.complexityScore != null)
                message.complexityScore = object.complexityScore | 0;
            return message;
        };

        /**
         * Creates a plain object from a SemanticSummary message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.SemanticSummary
         * @static
         * @param {documentation.SemanticSummary} message SemanticSummary
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        SemanticSummary.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (message.purpose != null && message.hasOwnProperty("purpose")) {
                object.purpose = message.purpose;
                if (options.oneofs)
                    object._purpose = "purpose";
            }
            if (message.featureDomain != null && message.hasOwnProperty("featureDomain")) {
                object.featureDomain = message.featureDomain;
                if (options.oneofs)
                    object._featureDomain = "featureDomain";
            }
            if (message.complexityScore != null && message.hasOwnProperty("complexityScore")) {
                object.complexityScore = message.complexityScore;
                if (options.oneofs)
                    object._complexityScore = "complexityScore";
            }
            return object;
        };

        /**
         * Converts this SemanticSummary to JSON.
         * @function toJSON
         * @memberof documentation.SemanticSummary
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        SemanticSummary.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for SemanticSummary
         * @function getTypeUrl
         * @memberof documentation.SemanticSummary
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        SemanticSummary.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.SemanticSummary";
        };

        return SemanticSummary;
    })();

    documentation.Node = (function() {

        /**
         * Properties of a Node.
         * @memberof documentation
         * @interface INode
         * @property {string|null} [uri] Node uri
         * @property {string|null} [projectId] Node projectId
         * @property {string|null} [repoId] Node repoId
         * @property {string|null} [name] Node name
         * @property {documentation.NodeKind|null} [kind] Node kind
         * @property {string|null} [filePath] Node filePath
         * @property {string|null} [language] Node language
         * @property {string|null} [codeSnippet] Node codeSnippet
         * @property {documentation.ISemanticSummary|null} [semanticSummary] Node semanticSummary
         * @property {string|null} [metadata] Node metadata
         */

        /**
         * Constructs a new Node.
         * @memberof documentation
         * @classdesc Represents a Node.
         * @implements INode
         * @constructor
         * @param {documentation.INode=} [properties] Properties to set
         */
        function Node(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * Node uri.
         * @member {string} uri
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.uri = "";

        /**
         * Node projectId.
         * @member {string} projectId
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.projectId = "";

        /**
         * Node repoId.
         * @member {string} repoId
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.repoId = "";

        /**
         * Node name.
         * @member {string} name
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.name = "";

        /**
         * Node kind.
         * @member {documentation.NodeKind} kind
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.kind = 0;

        /**
         * Node filePath.
         * @member {string} filePath
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.filePath = "";

        /**
         * Node language.
         * @member {string|null|undefined} language
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.language = null;

        /**
         * Node codeSnippet.
         * @member {string|null|undefined} codeSnippet
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.codeSnippet = null;

        /**
         * Node semanticSummary.
         * @member {documentation.ISemanticSummary|null|undefined} semanticSummary
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.semanticSummary = null;

        /**
         * Node metadata.
         * @member {string|null|undefined} metadata
         * @memberof documentation.Node
         * @instance
         */
        Node.prototype.metadata = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Node.prototype, "_language", {
            get: $util.oneOfGetter($oneOfFields = ["language"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Node.prototype, "_codeSnippet", {
            get: $util.oneOfGetter($oneOfFields = ["codeSnippet"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Node.prototype, "_semanticSummary", {
            get: $util.oneOfGetter($oneOfFields = ["semanticSummary"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(Node.prototype, "_metadata", {
            get: $util.oneOfGetter($oneOfFields = ["metadata"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new Node instance using the specified properties.
         * @function create
         * @memberof documentation.Node
         * @static
         * @param {documentation.INode=} [properties] Properties to set
         * @returns {documentation.Node} Node instance
         */
        Node.create = function create(properties) {
            return new Node(properties);
        };

        /**
         * Encodes the specified Node message. Does not implicitly {@link documentation.Node.verify|verify} messages.
         * @function encode
         * @memberof documentation.Node
         * @static
         * @param {documentation.INode} message Node message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Node.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.uri != null && Object.hasOwnProperty.call(message, "uri"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.uri);
            if (message.projectId != null && Object.hasOwnProperty.call(message, "projectId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.projectId);
            if (message.repoId != null && Object.hasOwnProperty.call(message, "repoId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.repoId);
            if (message.name != null && Object.hasOwnProperty.call(message, "name"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.name);
            if (message.kind != null && Object.hasOwnProperty.call(message, "kind"))
                writer.uint32(/* id 5, wireType 0 =*/40).int32(message.kind);
            if (message.filePath != null && Object.hasOwnProperty.call(message, "filePath"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.filePath);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.language);
            if (message.codeSnippet != null && Object.hasOwnProperty.call(message, "codeSnippet"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.codeSnippet);
            if (message.semanticSummary != null && Object.hasOwnProperty.call(message, "semanticSummary"))
                $root.documentation.SemanticSummary.encode(message.semanticSummary, writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            if (message.metadata != null && Object.hasOwnProperty.call(message, "metadata"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.metadata);
            return writer;
        };

        /**
         * Encodes the specified Node message, length delimited. Does not implicitly {@link documentation.Node.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.Node
         * @static
         * @param {documentation.INode} message Node message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Node.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a Node message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.Node
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.Node} Node
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Node.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.Node();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.uri = reader.string();
                        break;
                    }
                case 2: {
                        message.projectId = reader.string();
                        break;
                    }
                case 3: {
                        message.repoId = reader.string();
                        break;
                    }
                case 4: {
                        message.name = reader.string();
                        break;
                    }
                case 5: {
                        message.kind = reader.int32();
                        break;
                    }
                case 6: {
                        message.filePath = reader.string();
                        break;
                    }
                case 7: {
                        message.language = reader.string();
                        break;
                    }
                case 8: {
                        message.codeSnippet = reader.string();
                        break;
                    }
                case 9: {
                        message.semanticSummary = $root.documentation.SemanticSummary.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 10: {
                        message.metadata = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a Node message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.Node
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.Node} Node
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Node.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Node message.
         * @function verify
         * @memberof documentation.Node
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Node.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.uri != null && message.hasOwnProperty("uri"))
                if (!$util.isString(message.uri))
                    return "uri: string expected";
            if (message.projectId != null && message.hasOwnProperty("projectId"))
                if (!$util.isString(message.projectId))
                    return "projectId: string expected";
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                if (!$util.isString(message.repoId))
                    return "repoId: string expected";
            if (message.name != null && message.hasOwnProperty("name"))
                if (!$util.isString(message.name))
                    return "name: string expected";
            if (message.kind != null && message.hasOwnProperty("kind"))
                switch (message.kind) {
                default:
                    return "kind: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                case 7:
                    break;
                }
            if (message.filePath != null && message.hasOwnProperty("filePath"))
                if (!$util.isString(message.filePath))
                    return "filePath: string expected";
            if (message.language != null && message.hasOwnProperty("language")) {
                properties._language = 1;
                if (!$util.isString(message.language))
                    return "language: string expected";
            }
            if (message.codeSnippet != null && message.hasOwnProperty("codeSnippet")) {
                properties._codeSnippet = 1;
                if (!$util.isString(message.codeSnippet))
                    return "codeSnippet: string expected";
            }
            if (message.semanticSummary != null && message.hasOwnProperty("semanticSummary")) {
                properties._semanticSummary = 1;
                {
                    var error = $root.documentation.SemanticSummary.verify(message.semanticSummary, long + 1);
                    if (error)
                        return "semanticSummary." + error;
                }
            }
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                properties._metadata = 1;
                if (!$util.isString(message.metadata))
                    return "metadata: string expected";
            }
            return null;
        };

        /**
         * Creates a Node message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.Node
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.Node} Node
         */
        Node.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.Node)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.Node();
            if (object.uri != null)
                message.uri = String(object.uri);
            if (object.projectId != null)
                message.projectId = String(object.projectId);
            if (object.repoId != null)
                message.repoId = String(object.repoId);
            if (object.name != null)
                message.name = String(object.name);
            switch (object.kind) {
            default:
                if (typeof object.kind === "number") {
                    message.kind = object.kind;
                    break;
                }
                break;
            case "REPOSITORY":
            case 0:
                message.kind = 0;
                break;
            case "FILE":
            case 1:
                message.kind = 1;
                break;
            case "MODULE":
            case 2:
                message.kind = 2;
                break;
            case "CLASS":
            case 3:
                message.kind = 3;
                break;
            case "INTERFACE":
            case 4:
                message.kind = 4;
                break;
            case "FUNCTION":
            case 5:
                message.kind = 5;
                break;
            case "ENDPOINT":
            case 6:
                message.kind = 6;
                break;
            case "CLUSTER":
            case 7:
                message.kind = 7;
                break;
            }
            if (object.filePath != null)
                message.filePath = String(object.filePath);
            if (object.language != null)
                message.language = String(object.language);
            if (object.codeSnippet != null)
                message.codeSnippet = String(object.codeSnippet);
            if (object.semanticSummary != null) {
                if (typeof object.semanticSummary !== "object")
                    throw TypeError(".documentation.Node.semanticSummary: object expected");
                message.semanticSummary = $root.documentation.SemanticSummary.fromObject(object.semanticSummary, long + 1);
            }
            if (object.metadata != null)
                message.metadata = String(object.metadata);
            return message;
        };

        /**
         * Creates a plain object from a Node message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.Node
         * @static
         * @param {documentation.Node} message Node
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Node.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.uri = "";
                object.projectId = "";
                object.repoId = "";
                object.name = "";
                object.kind = options.enums === String ? "REPOSITORY" : 0;
                object.filePath = "";
            }
            if (message.uri != null && message.hasOwnProperty("uri"))
                object.uri = message.uri;
            if (message.projectId != null && message.hasOwnProperty("projectId"))
                object.projectId = message.projectId;
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                object.repoId = message.repoId;
            if (message.name != null && message.hasOwnProperty("name"))
                object.name = message.name;
            if (message.kind != null && message.hasOwnProperty("kind"))
                object.kind = options.enums === String ? $root.documentation.NodeKind[message.kind] === undefined ? message.kind : $root.documentation.NodeKind[message.kind] : message.kind;
            if (message.filePath != null && message.hasOwnProperty("filePath"))
                object.filePath = message.filePath;
            if (message.language != null && message.hasOwnProperty("language")) {
                object.language = message.language;
                if (options.oneofs)
                    object._language = "language";
            }
            if (message.codeSnippet != null && message.hasOwnProperty("codeSnippet")) {
                object.codeSnippet = message.codeSnippet;
                if (options.oneofs)
                    object._codeSnippet = "codeSnippet";
            }
            if (message.semanticSummary != null && message.hasOwnProperty("semanticSummary")) {
                object.semanticSummary = $root.documentation.SemanticSummary.toObject(message.semanticSummary, options);
                if (options.oneofs)
                    object._semanticSummary = "semanticSummary";
            }
            if (message.metadata != null && message.hasOwnProperty("metadata")) {
                object.metadata = message.metadata;
                if (options.oneofs)
                    object._metadata = "metadata";
            }
            return object;
        };

        /**
         * Converts this Node to JSON.
         * @function toJSON
         * @memberof documentation.Node
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Node.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for Node
         * @function getTypeUrl
         * @memberof documentation.Node
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        Node.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.Node";
        };

        return Node;
    })();

    documentation.CodeFile = (function() {

        /**
         * Properties of a CodeFile.
         * @memberof documentation
         * @interface ICodeFile
         * @property {string|null} [path] CodeFile path
         * @property {string|null} [content] CodeFile content
         * @property {string|null} [language] CodeFile language
         * @property {documentation.ChangeStatus|null} [state] CodeFile state
         */

        /**
         * Constructs a new CodeFile.
         * @memberof documentation
         * @classdesc Represents a CodeFile.
         * @implements ICodeFile
         * @constructor
         * @param {documentation.ICodeFile=} [properties] Properties to set
         */
        function CodeFile(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CodeFile path.
         * @member {string} path
         * @memberof documentation.CodeFile
         * @instance
         */
        CodeFile.prototype.path = "";

        /**
         * CodeFile content.
         * @member {string} content
         * @memberof documentation.CodeFile
         * @instance
         */
        CodeFile.prototype.content = "";

        /**
         * CodeFile language.
         * @member {string} language
         * @memberof documentation.CodeFile
         * @instance
         */
        CodeFile.prototype.language = "";

        /**
         * CodeFile state.
         * @member {documentation.ChangeStatus} state
         * @memberof documentation.CodeFile
         * @instance
         */
        CodeFile.prototype.state = 0;

        /**
         * Creates a new CodeFile instance using the specified properties.
         * @function create
         * @memberof documentation.CodeFile
         * @static
         * @param {documentation.ICodeFile=} [properties] Properties to set
         * @returns {documentation.CodeFile} CodeFile instance
         */
        CodeFile.create = function create(properties) {
            return new CodeFile(properties);
        };

        /**
         * Encodes the specified CodeFile message. Does not implicitly {@link documentation.CodeFile.verify|verify} messages.
         * @function encode
         * @memberof documentation.CodeFile
         * @static
         * @param {documentation.ICodeFile} message CodeFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodeFile.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            if (message.language != null && Object.hasOwnProperty.call(message, "language"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.language);
            if (message.state != null && Object.hasOwnProperty.call(message, "state"))
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.state);
            return writer;
        };

        /**
         * Encodes the specified CodeFile message, length delimited. Does not implicitly {@link documentation.CodeFile.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CodeFile
         * @static
         * @param {documentation.ICodeFile} message CodeFile message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodeFile.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CodeFile message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CodeFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CodeFile} CodeFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodeFile.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CodeFile();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                case 3: {
                        message.language = reader.string();
                        break;
                    }
                case 4: {
                        message.state = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CodeFile message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CodeFile
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CodeFile} CodeFile
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodeFile.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CodeFile message.
         * @function verify
         * @memberof documentation.CodeFile
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CodeFile.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.language != null && message.hasOwnProperty("language"))
                if (!$util.isString(message.language))
                    return "language: string expected";
            if (message.state != null && message.hasOwnProperty("state"))
                switch (message.state) {
                default:
                    return "state: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                    break;
                }
            return null;
        };

        /**
         * Creates a CodeFile message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CodeFile
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CodeFile} CodeFile
         */
        CodeFile.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.CodeFile)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.CodeFile();
            if (object.path != null)
                message.path = String(object.path);
            if (object.content != null)
                message.content = String(object.content);
            if (object.language != null)
                message.language = String(object.language);
            switch (object.state) {
            default:
                if (typeof object.state === "number") {
                    message.state = object.state;
                    break;
                }
                break;
            case "ADDED":
            case 0:
                message.state = 0;
                break;
            case "MODIFIED":
            case 1:
                message.state = 1;
                break;
            case "DELETED":
            case 2:
                message.state = 2;
                break;
            case "RENAMED":
            case 3:
                message.state = 3;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a CodeFile message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CodeFile
         * @static
         * @param {documentation.CodeFile} message CodeFile
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CodeFile.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.path = "";
                object.content = "";
                object.language = "";
                object.state = options.enums === String ? "ADDED" : 0;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.language != null && message.hasOwnProperty("language"))
                object.language = message.language;
            if (message.state != null && message.hasOwnProperty("state"))
                object.state = options.enums === String ? $root.documentation.ChangeStatus[message.state] === undefined ? message.state : $root.documentation.ChangeStatus[message.state] : message.state;
            return object;
        };

        /**
         * Converts this CodeFile to JSON.
         * @function toJSON
         * @memberof documentation.CodeFile
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CodeFile.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CodeFile
         * @function getTypeUrl
         * @memberof documentation.CodeFile
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CodeFile.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CodeFile";
        };

        return CodeFile;
    })();

    documentation.MultiAgentTask = (function() {

        /**
         * Properties of a MultiAgentTask.
         * @memberof documentation
         * @interface IMultiAgentTask
         * @property {string|null} [taskId] MultiAgentTask taskId
         * @property {string|null} [repoId] MultiAgentTask repoId
         * @property {documentation.TaskType|null} [taskType] MultiAgentTask taskType
         * @property {Array.<string>|null} [added] MultiAgentTask added
         * @property {Array.<documentation.INode>|null} [modified] MultiAgentTask modified
         * @property {Array.<documentation.INode>|null} [deleted] MultiAgentTask deleted
         * @property {documentation.MultiAgentTask.TaskStatus|null} [status] MultiAgentTask status
         * @property {Array.<string>|null} [commitMessage] MultiAgentTask commitMessage
         * @property {Array.<string>|null} [commitSha] MultiAgentTask commitSha
         * @property {string|null} [pullRequestUrl] MultiAgentTask pullRequestUrl
         * @property {google.protobuf.ITimestamp|null} [startedAt] MultiAgentTask startedAt
         * @property {google.protobuf.ITimestamp|null} [completedAt] MultiAgentTask completedAt
         * @property {documentation.IRepository|null} [repository] MultiAgentTask repository
         * @property {Array.<documentation.IErrorDetail>|null} [errors] MultiAgentTask errors
         * @property {string|null} [installationId] MultiAgentTask installationId
         * @property {Array.<documentation.ICodeFile>|null} [files] MultiAgentTask files
         */

        /**
         * Constructs a new MultiAgentTask.
         * @memberof documentation
         * @classdesc Represents a MultiAgentTask.
         * @implements IMultiAgentTask
         * @constructor
         * @param {documentation.IMultiAgentTask=} [properties] Properties to set
         */
        function MultiAgentTask(properties) {
            this.added = [];
            this.modified = [];
            this.deleted = [];
            this.commitMessage = [];
            this.commitSha = [];
            this.errors = [];
            this.files = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * MultiAgentTask taskId.
         * @member {string} taskId
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.taskId = "";

        /**
         * MultiAgentTask repoId.
         * @member {string} repoId
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.repoId = "";

        /**
         * MultiAgentTask taskType.
         * @member {documentation.TaskType} taskType
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.taskType = 0;

        /**
         * MultiAgentTask added.
         * @member {Array.<string>} added
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.added = $util.emptyArray;

        /**
         * MultiAgentTask modified.
         * @member {Array.<documentation.INode>} modified
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.modified = $util.emptyArray;

        /**
         * MultiAgentTask deleted.
         * @member {Array.<documentation.INode>} deleted
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.deleted = $util.emptyArray;

        /**
         * MultiAgentTask status.
         * @member {documentation.MultiAgentTask.TaskStatus} status
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.status = 0;

        /**
         * MultiAgentTask commitMessage.
         * @member {Array.<string>} commitMessage
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.commitMessage = $util.emptyArray;

        /**
         * MultiAgentTask commitSha.
         * @member {Array.<string>} commitSha
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.commitSha = $util.emptyArray;

        /**
         * MultiAgentTask pullRequestUrl.
         * @member {string|null|undefined} pullRequestUrl
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.pullRequestUrl = null;

        /**
         * MultiAgentTask startedAt.
         * @member {google.protobuf.ITimestamp|null|undefined} startedAt
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.startedAt = null;

        /**
         * MultiAgentTask completedAt.
         * @member {google.protobuf.ITimestamp|null|undefined} completedAt
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.completedAt = null;

        /**
         * MultiAgentTask repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.repository = null;

        /**
         * MultiAgentTask errors.
         * @member {Array.<documentation.IErrorDetail>} errors
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.errors = $util.emptyArray;

        /**
         * MultiAgentTask installationId.
         * @member {string} installationId
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.installationId = "";

        /**
         * MultiAgentTask files.
         * @member {Array.<documentation.ICodeFile>} files
         * @memberof documentation.MultiAgentTask
         * @instance
         */
        MultiAgentTask.prototype.files = $util.emptyArray;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(MultiAgentTask.prototype, "_pullRequestUrl", {
            get: $util.oneOfGetter($oneOfFields = ["pullRequestUrl"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new MultiAgentTask instance using the specified properties.
         * @function create
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {documentation.IMultiAgentTask=} [properties] Properties to set
         * @returns {documentation.MultiAgentTask} MultiAgentTask instance
         */
        MultiAgentTask.create = function create(properties) {
            return new MultiAgentTask(properties);
        };

        /**
         * Encodes the specified MultiAgentTask message. Does not implicitly {@link documentation.MultiAgentTask.verify|verify} messages.
         * @function encode
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {documentation.IMultiAgentTask} message MultiAgentTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MultiAgentTask.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            if (message.repoId != null && Object.hasOwnProperty.call(message, "repoId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.repoId);
            if (message.taskType != null && Object.hasOwnProperty.call(message, "taskType"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.taskType);
            if (message.added != null && message.added.length)
                for (var i = 0; i < message.added.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.added[i]);
            if (message.modified != null && message.modified.length)
                for (var i = 0; i < message.modified.length; ++i)
                    $root.documentation.Node.encode(message.modified[i], writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.deleted != null && message.deleted.length)
                for (var i = 0; i < message.deleted.length; ++i)
                    $root.documentation.Node.encode(message.deleted[i], writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 7, wireType 0 =*/56).int32(message.status);
            if (message.commitMessage != null && message.commitMessage.length)
                for (var i = 0; i < message.commitMessage.length; ++i)
                    writer.uint32(/* id 8, wireType 2 =*/66).string(message.commitMessage[i]);
            if (message.commitSha != null && message.commitSha.length)
                for (var i = 0; i < message.commitSha.length; ++i)
                    writer.uint32(/* id 9, wireType 2 =*/74).string(message.commitSha[i]);
            if (message.pullRequestUrl != null && Object.hasOwnProperty.call(message, "pullRequestUrl"))
                writer.uint32(/* id 10, wireType 2 =*/82).string(message.pullRequestUrl);
            if (message.startedAt != null && Object.hasOwnProperty.call(message, "startedAt"))
                $root.google.protobuf.Timestamp.encode(message.startedAt, writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            if (message.completedAt != null && Object.hasOwnProperty.call(message, "completedAt"))
                $root.google.protobuf.Timestamp.encode(message.completedAt, writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 13, wireType 2 =*/106).fork()).ldelim();
            if (message.errors != null && message.errors.length)
                for (var i = 0; i < message.errors.length; ++i)
                    $root.documentation.ErrorDetail.encode(message.errors[i], writer.uint32(/* id 14, wireType 2 =*/114).fork()).ldelim();
            if (message.installationId != null && Object.hasOwnProperty.call(message, "installationId"))
                writer.uint32(/* id 15, wireType 2 =*/122).string(message.installationId);
            if (message.files != null && message.files.length)
                for (var i = 0; i < message.files.length; ++i)
                    $root.documentation.CodeFile.encode(message.files[i], writer.uint32(/* id 16, wireType 2 =*/130).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified MultiAgentTask message, length delimited. Does not implicitly {@link documentation.MultiAgentTask.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {documentation.IMultiAgentTask} message MultiAgentTask message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        MultiAgentTask.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a MultiAgentTask message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.MultiAgentTask} MultiAgentTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MultiAgentTask.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.MultiAgentTask();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                case 2: {
                        message.repoId = reader.string();
                        break;
                    }
                case 3: {
                        message.taskType = reader.int32();
                        break;
                    }
                case 4: {
                        if (!(message.added && message.added.length))
                            message.added = [];
                        message.added.push(reader.string());
                        break;
                    }
                case 5: {
                        if (!(message.modified && message.modified.length))
                            message.modified = [];
                        message.modified.push($root.documentation.Node.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 6: {
                        if (!(message.deleted && message.deleted.length))
                            message.deleted = [];
                        message.deleted.push($root.documentation.Node.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 7: {
                        message.status = reader.int32();
                        break;
                    }
                case 8: {
                        if (!(message.commitMessage && message.commitMessage.length))
                            message.commitMessage = [];
                        message.commitMessage.push(reader.string());
                        break;
                    }
                case 9: {
                        if (!(message.commitSha && message.commitSha.length))
                            message.commitSha = [];
                        message.commitSha.push(reader.string());
                        break;
                    }
                case 10: {
                        message.pullRequestUrl = reader.string();
                        break;
                    }
                case 11: {
                        message.startedAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 12: {
                        message.completedAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 13: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 14: {
                        if (!(message.errors && message.errors.length))
                            message.errors = [];
                        message.errors.push($root.documentation.ErrorDetail.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 15: {
                        message.installationId = reader.string();
                        break;
                    }
                case 16: {
                        if (!(message.files && message.files.length))
                            message.files = [];
                        message.files.push($root.documentation.CodeFile.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a MultiAgentTask message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.MultiAgentTask} MultiAgentTask
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        MultiAgentTask.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a MultiAgentTask message.
         * @function verify
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        MultiAgentTask.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                if (!$util.isString(message.repoId))
                    return "repoId: string expected";
            if (message.taskType != null && message.hasOwnProperty("taskType"))
                switch (message.taskType) {
                default:
                    return "taskType: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                case 6:
                    break;
                }
            if (message.added != null && message.hasOwnProperty("added")) {
                if (!Array.isArray(message.added))
                    return "added: array expected";
                for (var i = 0; i < message.added.length; ++i)
                    if (!$util.isString(message.added[i]))
                        return "added: string[] expected";
            }
            if (message.modified != null && message.hasOwnProperty("modified")) {
                if (!Array.isArray(message.modified))
                    return "modified: array expected";
                for (var i = 0; i < message.modified.length; ++i) {
                    var error = $root.documentation.Node.verify(message.modified[i], long + 1);
                    if (error)
                        return "modified." + error;
                }
            }
            if (message.deleted != null && message.hasOwnProperty("deleted")) {
                if (!Array.isArray(message.deleted))
                    return "deleted: array expected";
                for (var i = 0; i < message.deleted.length; ++i) {
                    var error = $root.documentation.Node.verify(message.deleted[i], long + 1);
                    if (error)
                        return "deleted." + error;
                }
            }
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.commitMessage != null && message.hasOwnProperty("commitMessage")) {
                if (!Array.isArray(message.commitMessage))
                    return "commitMessage: array expected";
                for (var i = 0; i < message.commitMessage.length; ++i)
                    if (!$util.isString(message.commitMessage[i]))
                        return "commitMessage: string[] expected";
            }
            if (message.commitSha != null && message.hasOwnProperty("commitSha")) {
                if (!Array.isArray(message.commitSha))
                    return "commitSha: array expected";
                for (var i = 0; i < message.commitSha.length; ++i)
                    if (!$util.isString(message.commitSha[i]))
                        return "commitSha: string[] expected";
            }
            if (message.pullRequestUrl != null && message.hasOwnProperty("pullRequestUrl")) {
                properties._pullRequestUrl = 1;
                if (!$util.isString(message.pullRequestUrl))
                    return "pullRequestUrl: string expected";
            }
            if (message.startedAt != null && message.hasOwnProperty("startedAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.startedAt, long + 1);
                if (error)
                    return "startedAt." + error;
            }
            if (message.completedAt != null && message.hasOwnProperty("completedAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.completedAt, long + 1);
                if (error)
                    return "completedAt." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository, long + 1);
                if (error)
                    return "repository." + error;
            }
            if (message.errors != null && message.hasOwnProperty("errors")) {
                if (!Array.isArray(message.errors))
                    return "errors: array expected";
                for (var i = 0; i < message.errors.length; ++i) {
                    var error = $root.documentation.ErrorDetail.verify(message.errors[i], long + 1);
                    if (error)
                        return "errors." + error;
                }
            }
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                if (!$util.isString(message.installationId))
                    return "installationId: string expected";
            if (message.files != null && message.hasOwnProperty("files")) {
                if (!Array.isArray(message.files))
                    return "files: array expected";
                for (var i = 0; i < message.files.length; ++i) {
                    var error = $root.documentation.CodeFile.verify(message.files[i], long + 1);
                    if (error)
                        return "files." + error;
                }
            }
            return null;
        };

        /**
         * Creates a MultiAgentTask message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.MultiAgentTask} MultiAgentTask
         */
        MultiAgentTask.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.MultiAgentTask)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.MultiAgentTask();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            if (object.repoId != null)
                message.repoId = String(object.repoId);
            switch (object.taskType) {
            default:
                if (typeof object.taskType === "number") {
                    message.taskType = object.taskType;
                    break;
                }
                break;
            case "UNKNOWN_TASK":
            case 0:
                message.taskType = 0;
                break;
            case "INITIALIZE":
            case 1:
                message.taskType = 1;
                break;
            case "UPDATE":
            case 2:
                message.taskType = 2;
                break;
            case "REGENERATE":
            case 3:
                message.taskType = 3;
                break;
            case "VALIDATE":
            case 4:
                message.taskType = 4;
                break;
            case "REPARSE":
            case 5:
                message.taskType = 5;
                break;
            case "DELETE":
            case 6:
                message.taskType = 6;
                break;
            }
            if (object.added) {
                if (!Array.isArray(object.added))
                    throw TypeError(".documentation.MultiAgentTask.added: array expected");
                message.added = [];
                for (var i = 0; i < object.added.length; ++i)
                    message.added[i] = String(object.added[i]);
            }
            if (object.modified) {
                if (!Array.isArray(object.modified))
                    throw TypeError(".documentation.MultiAgentTask.modified: array expected");
                message.modified = [];
                for (var i = 0; i < object.modified.length; ++i) {
                    if (typeof object.modified[i] !== "object")
                        throw TypeError(".documentation.MultiAgentTask.modified: object expected");
                    message.modified[i] = $root.documentation.Node.fromObject(object.modified[i], long + 1);
                }
            }
            if (object.deleted) {
                if (!Array.isArray(object.deleted))
                    throw TypeError(".documentation.MultiAgentTask.deleted: array expected");
                message.deleted = [];
                for (var i = 0; i < object.deleted.length; ++i) {
                    if (typeof object.deleted[i] !== "object")
                        throw TypeError(".documentation.MultiAgentTask.deleted: object expected");
                    message.deleted[i] = $root.documentation.Node.fromObject(object.deleted[i], long + 1);
                }
            }
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "SUCCESS":
            case 0:
                message.status = 0;
                break;
            case "PARTIAL_SUCCESS":
            case 1:
                message.status = 1;
                break;
            case "FAILED":
            case 2:
                message.status = 2;
                break;
            case "CANCELLED":
            case 3:
                message.status = 3;
                break;
            case "TIMEOUT":
            case 4:
                message.status = 4;
                break;
            }
            if (object.commitMessage) {
                if (!Array.isArray(object.commitMessage))
                    throw TypeError(".documentation.MultiAgentTask.commitMessage: array expected");
                message.commitMessage = [];
                for (var i = 0; i < object.commitMessage.length; ++i)
                    message.commitMessage[i] = String(object.commitMessage[i]);
            }
            if (object.commitSha) {
                if (!Array.isArray(object.commitSha))
                    throw TypeError(".documentation.MultiAgentTask.commitSha: array expected");
                message.commitSha = [];
                for (var i = 0; i < object.commitSha.length; ++i)
                    message.commitSha[i] = String(object.commitSha[i]);
            }
            if (object.pullRequestUrl != null)
                message.pullRequestUrl = String(object.pullRequestUrl);
            if (object.startedAt != null) {
                if (typeof object.startedAt !== "object")
                    throw TypeError(".documentation.MultiAgentTask.startedAt: object expected");
                message.startedAt = $root.google.protobuf.Timestamp.fromObject(object.startedAt, long + 1);
            }
            if (object.completedAt != null) {
                if (typeof object.completedAt !== "object")
                    throw TypeError(".documentation.MultiAgentTask.completedAt: object expected");
                message.completedAt = $root.google.protobuf.Timestamp.fromObject(object.completedAt, long + 1);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.MultiAgentTask.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository, long + 1);
            }
            if (object.errors) {
                if (!Array.isArray(object.errors))
                    throw TypeError(".documentation.MultiAgentTask.errors: array expected");
                message.errors = [];
                for (var i = 0; i < object.errors.length; ++i) {
                    if (typeof object.errors[i] !== "object")
                        throw TypeError(".documentation.MultiAgentTask.errors: object expected");
                    message.errors[i] = $root.documentation.ErrorDetail.fromObject(object.errors[i], long + 1);
                }
            }
            if (object.installationId != null)
                message.installationId = String(object.installationId);
            if (object.files) {
                if (!Array.isArray(object.files))
                    throw TypeError(".documentation.MultiAgentTask.files: array expected");
                message.files = [];
                for (var i = 0; i < object.files.length; ++i) {
                    if (typeof object.files[i] !== "object")
                        throw TypeError(".documentation.MultiAgentTask.files: object expected");
                    message.files[i] = $root.documentation.CodeFile.fromObject(object.files[i], long + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a MultiAgentTask message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {documentation.MultiAgentTask} message MultiAgentTask
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        MultiAgentTask.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.added = [];
                object.modified = [];
                object.deleted = [];
                object.commitMessage = [];
                object.commitSha = [];
                object.errors = [];
                object.files = [];
            }
            if (options.defaults) {
                object.taskId = "";
                object.repoId = "";
                object.taskType = options.enums === String ? "UNKNOWN_TASK" : 0;
                object.status = options.enums === String ? "SUCCESS" : 0;
                object.startedAt = null;
                object.completedAt = null;
                object.repository = null;
                object.installationId = "";
            }
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                object.repoId = message.repoId;
            if (message.taskType != null && message.hasOwnProperty("taskType"))
                object.taskType = options.enums === String ? $root.documentation.TaskType[message.taskType] === undefined ? message.taskType : $root.documentation.TaskType[message.taskType] : message.taskType;
            if (message.added && message.added.length) {
                object.added = [];
                for (var j = 0; j < message.added.length; ++j)
                    object.added[j] = message.added[j];
            }
            if (message.modified && message.modified.length) {
                object.modified = [];
                for (var j = 0; j < message.modified.length; ++j)
                    object.modified[j] = $root.documentation.Node.toObject(message.modified[j], options);
            }
            if (message.deleted && message.deleted.length) {
                object.deleted = [];
                for (var j = 0; j < message.deleted.length; ++j)
                    object.deleted[j] = $root.documentation.Node.toObject(message.deleted[j], options);
            }
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.documentation.MultiAgentTask.TaskStatus[message.status] === undefined ? message.status : $root.documentation.MultiAgentTask.TaskStatus[message.status] : message.status;
            if (message.commitMessage && message.commitMessage.length) {
                object.commitMessage = [];
                for (var j = 0; j < message.commitMessage.length; ++j)
                    object.commitMessage[j] = message.commitMessage[j];
            }
            if (message.commitSha && message.commitSha.length) {
                object.commitSha = [];
                for (var j = 0; j < message.commitSha.length; ++j)
                    object.commitSha[j] = message.commitSha[j];
            }
            if (message.pullRequestUrl != null && message.hasOwnProperty("pullRequestUrl")) {
                object.pullRequestUrl = message.pullRequestUrl;
                if (options.oneofs)
                    object._pullRequestUrl = "pullRequestUrl";
            }
            if (message.startedAt != null && message.hasOwnProperty("startedAt"))
                object.startedAt = $root.google.protobuf.Timestamp.toObject(message.startedAt, options);
            if (message.completedAt != null && message.hasOwnProperty("completedAt"))
                object.completedAt = $root.google.protobuf.Timestamp.toObject(message.completedAt, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.errors && message.errors.length) {
                object.errors = [];
                for (var j = 0; j < message.errors.length; ++j)
                    object.errors[j] = $root.documentation.ErrorDetail.toObject(message.errors[j], options);
            }
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                object.installationId = message.installationId;
            if (message.files && message.files.length) {
                object.files = [];
                for (var j = 0; j < message.files.length; ++j)
                    object.files[j] = $root.documentation.CodeFile.toObject(message.files[j], options);
            }
            return object;
        };

        /**
         * Converts this MultiAgentTask to JSON.
         * @function toJSON
         * @memberof documentation.MultiAgentTask
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        MultiAgentTask.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for MultiAgentTask
         * @function getTypeUrl
         * @memberof documentation.MultiAgentTask
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        MultiAgentTask.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.MultiAgentTask";
        };

        /**
         * TaskStatus enum.
         * @name documentation.MultiAgentTask.TaskStatus
         * @enum {number}
         * @property {number} SUCCESS=0 SUCCESS value
         * @property {number} PARTIAL_SUCCESS=1 PARTIAL_SUCCESS value
         * @property {number} FAILED=2 FAILED value
         * @property {number} CANCELLED=3 CANCELLED value
         * @property {number} TIMEOUT=4 TIMEOUT value
         */
        MultiAgentTask.TaskStatus = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "SUCCESS"] = 0;
            values[valuesById[1] = "PARTIAL_SUCCESS"] = 1;
            values[valuesById[2] = "FAILED"] = 2;
            values[valuesById[3] = "CANCELLED"] = 3;
            values[valuesById[4] = "TIMEOUT"] = 4;
            return values;
        })();

        return MultiAgentTask;
    })();

    documentation.RepositoryStateUpdate = (function() {

        /**
         * Properties of a RepositoryStateUpdate.
         * @memberof documentation
         * @interface IRepositoryStateUpdate
         * @property {string|null} [repoId] RepositoryStateUpdate repoId
         * @property {documentation.RepositoryStateUpdate.State|null} [state] RepositoryStateUpdate state
         */

        /**
         * Constructs a new RepositoryStateUpdate.
         * @memberof documentation
         * @classdesc Represents a RepositoryStateUpdate.
         * @implements IRepositoryStateUpdate
         * @constructor
         * @param {documentation.IRepositoryStateUpdate=} [properties] Properties to set
         */
        function RepositoryStateUpdate(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * RepositoryStateUpdate repoId.
         * @member {string} repoId
         * @memberof documentation.RepositoryStateUpdate
         * @instance
         */
        RepositoryStateUpdate.prototype.repoId = "";

        /**
         * RepositoryStateUpdate state.
         * @member {documentation.RepositoryStateUpdate.State} state
         * @memberof documentation.RepositoryStateUpdate
         * @instance
         */
        RepositoryStateUpdate.prototype.state = 0;

        /**
         * Creates a new RepositoryStateUpdate instance using the specified properties.
         * @function create
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {documentation.IRepositoryStateUpdate=} [properties] Properties to set
         * @returns {documentation.RepositoryStateUpdate} RepositoryStateUpdate instance
         */
        RepositoryStateUpdate.create = function create(properties) {
            return new RepositoryStateUpdate(properties);
        };

        /**
         * Encodes the specified RepositoryStateUpdate message. Does not implicitly {@link documentation.RepositoryStateUpdate.verify|verify} messages.
         * @function encode
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {documentation.IRepositoryStateUpdate} message RepositoryStateUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepositoryStateUpdate.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.repoId != null && Object.hasOwnProperty.call(message, "repoId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.repoId);
            if (message.state != null && Object.hasOwnProperty.call(message, "state"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.state);
            return writer;
        };

        /**
         * Encodes the specified RepositoryStateUpdate message, length delimited. Does not implicitly {@link documentation.RepositoryStateUpdate.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {documentation.IRepositoryStateUpdate} message RepositoryStateUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        RepositoryStateUpdate.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a RepositoryStateUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.RepositoryStateUpdate} RepositoryStateUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepositoryStateUpdate.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.RepositoryStateUpdate();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.repoId = reader.string();
                        break;
                    }
                case 2: {
                        message.state = reader.int32();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a RepositoryStateUpdate message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.RepositoryStateUpdate} RepositoryStateUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        RepositoryStateUpdate.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a RepositoryStateUpdate message.
         * @function verify
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        RepositoryStateUpdate.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                if (!$util.isString(message.repoId))
                    return "repoId: string expected";
            if (message.state != null && message.hasOwnProperty("state"))
                switch (message.state) {
                default:
                    return "state: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                    break;
                }
            return null;
        };

        /**
         * Creates a RepositoryStateUpdate message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.RepositoryStateUpdate} RepositoryStateUpdate
         */
        RepositoryStateUpdate.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.RepositoryStateUpdate)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.RepositoryStateUpdate();
            if (object.repoId != null)
                message.repoId = String(object.repoId);
            switch (object.state) {
            default:
                if (typeof object.state === "number") {
                    message.state = object.state;
                    break;
                }
                break;
            case "PENDING":
            case 0:
                message.state = 0;
                break;
            case "INDEXING":
            case 1:
                message.state = 1;
                break;
            case "GENERATING":
            case 2:
                message.state = 2;
                break;
            case "INDEXED":
            case 3:
                message.state = 3;
                break;
            }
            return message;
        };

        /**
         * Creates a plain object from a RepositoryStateUpdate message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {documentation.RepositoryStateUpdate} message RepositoryStateUpdate
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        RepositoryStateUpdate.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.repoId = "";
                object.state = options.enums === String ? "PENDING" : 0;
            }
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                object.repoId = message.repoId;
            if (message.state != null && message.hasOwnProperty("state"))
                object.state = options.enums === String ? $root.documentation.RepositoryStateUpdate.State[message.state] === undefined ? message.state : $root.documentation.RepositoryStateUpdate.State[message.state] : message.state;
            return object;
        };

        /**
         * Converts this RepositoryStateUpdate to JSON.
         * @function toJSON
         * @memberof documentation.RepositoryStateUpdate
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        RepositoryStateUpdate.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for RepositoryStateUpdate
         * @function getTypeUrl
         * @memberof documentation.RepositoryStateUpdate
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        RepositoryStateUpdate.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.RepositoryStateUpdate";
        };

        /**
         * State enum.
         * @name documentation.RepositoryStateUpdate.State
         * @enum {number}
         * @property {number} PENDING=0 PENDING value
         * @property {number} INDEXING=1 INDEXING value
         * @property {number} GENERATING=2 GENERATING value
         * @property {number} INDEXED=3 INDEXED value
         */
        RepositoryStateUpdate.State = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "PENDING"] = 0;
            values[valuesById[1] = "INDEXING"] = 1;
            values[valuesById[2] = "GENERATING"] = 2;
            values[valuesById[3] = "INDEXED"] = 3;
            return values;
        })();

        return RepositoryStateUpdate;
    })();

    documentation.TaskResult = (function() {

        /**
         * Properties of a TaskResult.
         * @memberof documentation
         * @interface ITaskResult
         * @property {string|null} [taskId] TaskResult taskId
         * @property {string|null} [correlationId] TaskResult correlationId
         * @property {documentation.TaskResult.TaskStatus|null} [status] TaskResult status
         * @property {Array.<documentation.IDocumentationFile>|null} [generatedFiles] TaskResult generatedFiles
         * @property {documentation.IGenerationStats|null} [stats] TaskResult stats
         * @property {string|null} [commitMessage] TaskResult commitMessage
         * @property {string|null} [commitSha] TaskResult commitSha
         * @property {string|null} [pullRequestUrl] TaskResult pullRequestUrl
         * @property {Array.<documentation.IErrorDetail>|null} [errors] TaskResult errors
         * @property {Array.<string>|null} [warnings] TaskResult warnings
         * @property {google.protobuf.ITimestamp|null} [startedAt] TaskResult startedAt
         * @property {google.protobuf.ITimestamp|null} [completedAt] TaskResult completedAt
         * @property {documentation.IRepository|null} [repository] TaskResult repository
         * @property {string|null} [installationId] TaskResult installationId
         * @property {documentation.ITaskWrapper|null} [originalTask] TaskResult originalTask
         * @property {string|null} [projectId] TaskResult projectId
         * @property {string|null} [repoId] TaskResult repoId
         */

        /**
         * Constructs a new TaskResult.
         * @memberof documentation
         * @classdesc Represents a TaskResult.
         * @implements ITaskResult
         * @constructor
         * @param {documentation.ITaskResult=} [properties] Properties to set
         */
        function TaskResult(properties) {
            this.generatedFiles = [];
            this.errors = [];
            this.warnings = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskResult taskId.
         * @member {string} taskId
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.taskId = "";

        /**
         * TaskResult correlationId.
         * @member {string} correlationId
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.correlationId = "";

        /**
         * TaskResult status.
         * @member {documentation.TaskResult.TaskStatus} status
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.status = 0;

        /**
         * TaskResult generatedFiles.
         * @member {Array.<documentation.IDocumentationFile>} generatedFiles
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.generatedFiles = $util.emptyArray;

        /**
         * TaskResult stats.
         * @member {documentation.IGenerationStats|null|undefined} stats
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.stats = null;

        /**
         * TaskResult commitMessage.
         * @member {string} commitMessage
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.commitMessage = "";

        /**
         * TaskResult commitSha.
         * @member {string} commitSha
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.commitSha = "";

        /**
         * TaskResult pullRequestUrl.
         * @member {string} pullRequestUrl
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.pullRequestUrl = "";

        /**
         * TaskResult errors.
         * @member {Array.<documentation.IErrorDetail>} errors
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.errors = $util.emptyArray;

        /**
         * TaskResult warnings.
         * @member {Array.<string>} warnings
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.warnings = $util.emptyArray;

        /**
         * TaskResult startedAt.
         * @member {google.protobuf.ITimestamp|null|undefined} startedAt
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.startedAt = null;

        /**
         * TaskResult completedAt.
         * @member {google.protobuf.ITimestamp|null|undefined} completedAt
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.completedAt = null;

        /**
         * TaskResult repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.repository = null;

        /**
         * TaskResult installationId.
         * @member {string} installationId
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.installationId = "";

        /**
         * TaskResult originalTask.
         * @member {documentation.ITaskWrapper|null|undefined} originalTask
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.originalTask = null;

        /**
         * TaskResult projectId.
         * @member {string|null|undefined} projectId
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.projectId = null;

        /**
         * TaskResult repoId.
         * @member {string} repoId
         * @memberof documentation.TaskResult
         * @instance
         */
        TaskResult.prototype.repoId = "";

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(TaskResult.prototype, "_originalTask", {
            get: $util.oneOfGetter($oneOfFields = ["originalTask"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(TaskResult.prototype, "_projectId", {
            get: $util.oneOfGetter($oneOfFields = ["projectId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new TaskResult instance using the specified properties.
         * @function create
         * @memberof documentation.TaskResult
         * @static
         * @param {documentation.ITaskResult=} [properties] Properties to set
         * @returns {documentation.TaskResult} TaskResult instance
         */
        TaskResult.create = function create(properties) {
            return new TaskResult(properties);
        };

        /**
         * Encodes the specified TaskResult message. Does not implicitly {@link documentation.TaskResult.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskResult
         * @static
         * @param {documentation.ITaskResult} message TaskResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskResult.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            if (message.correlationId != null && Object.hasOwnProperty.call(message, "correlationId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.correlationId);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.status);
            if (message.generatedFiles != null && message.generatedFiles.length)
                for (var i = 0; i < message.generatedFiles.length; ++i)
                    $root.documentation.DocumentationFile.encode(message.generatedFiles[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.stats != null && Object.hasOwnProperty.call(message, "stats"))
                $root.documentation.GenerationStats.encode(message.stats, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.commitMessage != null && Object.hasOwnProperty.call(message, "commitMessage"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.commitMessage);
            if (message.commitSha != null && Object.hasOwnProperty.call(message, "commitSha"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.commitSha);
            if (message.pullRequestUrl != null && Object.hasOwnProperty.call(message, "pullRequestUrl"))
                writer.uint32(/* id 8, wireType 2 =*/66).string(message.pullRequestUrl);
            if (message.errors != null && message.errors.length)
                for (var i = 0; i < message.errors.length; ++i)
                    $root.documentation.ErrorDetail.encode(message.errors[i], writer.uint32(/* id 9, wireType 2 =*/74).fork()).ldelim();
            if (message.warnings != null && message.warnings.length)
                for (var i = 0; i < message.warnings.length; ++i)
                    writer.uint32(/* id 10, wireType 2 =*/82).string(message.warnings[i]);
            if (message.startedAt != null && Object.hasOwnProperty.call(message, "startedAt"))
                $root.google.protobuf.Timestamp.encode(message.startedAt, writer.uint32(/* id 11, wireType 2 =*/90).fork()).ldelim();
            if (message.completedAt != null && Object.hasOwnProperty.call(message, "completedAt"))
                $root.google.protobuf.Timestamp.encode(message.completedAt, writer.uint32(/* id 12, wireType 2 =*/98).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 13, wireType 2 =*/106).fork()).ldelim();
            if (message.installationId != null && Object.hasOwnProperty.call(message, "installationId"))
                writer.uint32(/* id 14, wireType 2 =*/114).string(message.installationId);
            if (message.originalTask != null && Object.hasOwnProperty.call(message, "originalTask"))
                $root.documentation.TaskWrapper.encode(message.originalTask, writer.uint32(/* id 15, wireType 2 =*/122).fork()).ldelim();
            if (message.projectId != null && Object.hasOwnProperty.call(message, "projectId"))
                writer.uint32(/* id 16, wireType 2 =*/130).string(message.projectId);
            if (message.repoId != null && Object.hasOwnProperty.call(message, "repoId"))
                writer.uint32(/* id 17, wireType 2 =*/138).string(message.repoId);
            return writer;
        };

        /**
         * Encodes the specified TaskResult message, length delimited. Does not implicitly {@link documentation.TaskResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskResult
         * @static
         * @param {documentation.ITaskResult} message TaskResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskResult.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskResult message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskResult} TaskResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskResult.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskResult();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                case 2: {
                        message.correlationId = reader.string();
                        break;
                    }
                case 3: {
                        message.status = reader.int32();
                        break;
                    }
                case 4: {
                        if (!(message.generatedFiles && message.generatedFiles.length))
                            message.generatedFiles = [];
                        message.generatedFiles.push($root.documentation.DocumentationFile.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 5: {
                        message.stats = $root.documentation.GenerationStats.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.commitMessage = reader.string();
                        break;
                    }
                case 7: {
                        message.commitSha = reader.string();
                        break;
                    }
                case 8: {
                        message.pullRequestUrl = reader.string();
                        break;
                    }
                case 9: {
                        if (!(message.errors && message.errors.length))
                            message.errors = [];
                        message.errors.push($root.documentation.ErrorDetail.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 10: {
                        if (!(message.warnings && message.warnings.length))
                            message.warnings = [];
                        message.warnings.push(reader.string());
                        break;
                    }
                case 11: {
                        message.startedAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 12: {
                        message.completedAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 13: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 14: {
                        message.installationId = reader.string();
                        break;
                    }
                case 15: {
                        message.originalTask = $root.documentation.TaskWrapper.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 16: {
                        message.projectId = reader.string();
                        break;
                    }
                case 17: {
                        message.repoId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskResult} TaskResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskResult.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskResult message.
         * @function verify
         * @memberof documentation.TaskResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskResult.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            if (message.correlationId != null && message.hasOwnProperty("correlationId"))
                if (!$util.isString(message.correlationId))
                    return "correlationId: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.generatedFiles != null && message.hasOwnProperty("generatedFiles")) {
                if (!Array.isArray(message.generatedFiles))
                    return "generatedFiles: array expected";
                for (var i = 0; i < message.generatedFiles.length; ++i) {
                    var error = $root.documentation.DocumentationFile.verify(message.generatedFiles[i], long + 1);
                    if (error)
                        return "generatedFiles." + error;
                }
            }
            if (message.stats != null && message.hasOwnProperty("stats")) {
                var error = $root.documentation.GenerationStats.verify(message.stats, long + 1);
                if (error)
                    return "stats." + error;
            }
            if (message.commitMessage != null && message.hasOwnProperty("commitMessage"))
                if (!$util.isString(message.commitMessage))
                    return "commitMessage: string expected";
            if (message.commitSha != null && message.hasOwnProperty("commitSha"))
                if (!$util.isString(message.commitSha))
                    return "commitSha: string expected";
            if (message.pullRequestUrl != null && message.hasOwnProperty("pullRequestUrl"))
                if (!$util.isString(message.pullRequestUrl))
                    return "pullRequestUrl: string expected";
            if (message.errors != null && message.hasOwnProperty("errors")) {
                if (!Array.isArray(message.errors))
                    return "errors: array expected";
                for (var i = 0; i < message.errors.length; ++i) {
                    var error = $root.documentation.ErrorDetail.verify(message.errors[i], long + 1);
                    if (error)
                        return "errors." + error;
                }
            }
            if (message.warnings != null && message.hasOwnProperty("warnings")) {
                if (!Array.isArray(message.warnings))
                    return "warnings: array expected";
                for (var i = 0; i < message.warnings.length; ++i)
                    if (!$util.isString(message.warnings[i]))
                        return "warnings: string[] expected";
            }
            if (message.startedAt != null && message.hasOwnProperty("startedAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.startedAt, long + 1);
                if (error)
                    return "startedAt." + error;
            }
            if (message.completedAt != null && message.hasOwnProperty("completedAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.completedAt, long + 1);
                if (error)
                    return "completedAt." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository, long + 1);
                if (error)
                    return "repository." + error;
            }
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                if (!$util.isString(message.installationId))
                    return "installationId: string expected";
            if (message.originalTask != null && message.hasOwnProperty("originalTask")) {
                properties._originalTask = 1;
                {
                    var error = $root.documentation.TaskWrapper.verify(message.originalTask, long + 1);
                    if (error)
                        return "originalTask." + error;
                }
            }
            if (message.projectId != null && message.hasOwnProperty("projectId")) {
                properties._projectId = 1;
                if (!$util.isString(message.projectId))
                    return "projectId: string expected";
            }
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                if (!$util.isString(message.repoId))
                    return "repoId: string expected";
            return null;
        };

        /**
         * Creates a TaskResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskResult} TaskResult
         */
        TaskResult.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.TaskResult)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.TaskResult();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            if (object.correlationId != null)
                message.correlationId = String(object.correlationId);
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "SUCCESS":
            case 0:
                message.status = 0;
                break;
            case "PARTIAL_SUCCESS":
            case 1:
                message.status = 1;
                break;
            case "FAILED":
            case 2:
                message.status = 2;
                break;
            case "CANCELLED":
            case 3:
                message.status = 3;
                break;
            case "TIMEOUT":
            case 4:
                message.status = 4;
                break;
            }
            if (object.generatedFiles) {
                if (!Array.isArray(object.generatedFiles))
                    throw TypeError(".documentation.TaskResult.generatedFiles: array expected");
                message.generatedFiles = [];
                for (var i = 0; i < object.generatedFiles.length; ++i) {
                    if (typeof object.generatedFiles[i] !== "object")
                        throw TypeError(".documentation.TaskResult.generatedFiles: object expected");
                    message.generatedFiles[i] = $root.documentation.DocumentationFile.fromObject(object.generatedFiles[i], long + 1);
                }
            }
            if (object.stats != null) {
                if (typeof object.stats !== "object")
                    throw TypeError(".documentation.TaskResult.stats: object expected");
                message.stats = $root.documentation.GenerationStats.fromObject(object.stats, long + 1);
            }
            if (object.commitMessage != null)
                message.commitMessage = String(object.commitMessage);
            if (object.commitSha != null)
                message.commitSha = String(object.commitSha);
            if (object.pullRequestUrl != null)
                message.pullRequestUrl = String(object.pullRequestUrl);
            if (object.errors) {
                if (!Array.isArray(object.errors))
                    throw TypeError(".documentation.TaskResult.errors: array expected");
                message.errors = [];
                for (var i = 0; i < object.errors.length; ++i) {
                    if (typeof object.errors[i] !== "object")
                        throw TypeError(".documentation.TaskResult.errors: object expected");
                    message.errors[i] = $root.documentation.ErrorDetail.fromObject(object.errors[i], long + 1);
                }
            }
            if (object.warnings) {
                if (!Array.isArray(object.warnings))
                    throw TypeError(".documentation.TaskResult.warnings: array expected");
                message.warnings = [];
                for (var i = 0; i < object.warnings.length; ++i)
                    message.warnings[i] = String(object.warnings[i]);
            }
            if (object.startedAt != null) {
                if (typeof object.startedAt !== "object")
                    throw TypeError(".documentation.TaskResult.startedAt: object expected");
                message.startedAt = $root.google.protobuf.Timestamp.fromObject(object.startedAt, long + 1);
            }
            if (object.completedAt != null) {
                if (typeof object.completedAt !== "object")
                    throw TypeError(".documentation.TaskResult.completedAt: object expected");
                message.completedAt = $root.google.protobuf.Timestamp.fromObject(object.completedAt, long + 1);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.TaskResult.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository, long + 1);
            }
            if (object.installationId != null)
                message.installationId = String(object.installationId);
            if (object.originalTask != null) {
                if (typeof object.originalTask !== "object")
                    throw TypeError(".documentation.TaskResult.originalTask: object expected");
                message.originalTask = $root.documentation.TaskWrapper.fromObject(object.originalTask, long + 1);
            }
            if (object.projectId != null)
                message.projectId = String(object.projectId);
            if (object.repoId != null)
                message.repoId = String(object.repoId);
            return message;
        };

        /**
         * Creates a plain object from a TaskResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskResult
         * @static
         * @param {documentation.TaskResult} message TaskResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskResult.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.generatedFiles = [];
                object.errors = [];
                object.warnings = [];
            }
            if (options.defaults) {
                object.taskId = "";
                object.correlationId = "";
                object.status = options.enums === String ? "SUCCESS" : 0;
                object.stats = null;
                object.commitMessage = "";
                object.commitSha = "";
                object.pullRequestUrl = "";
                object.startedAt = null;
                object.completedAt = null;
                object.repository = null;
                object.installationId = "";
                object.repoId = "";
            }
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            if (message.correlationId != null && message.hasOwnProperty("correlationId"))
                object.correlationId = message.correlationId;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.documentation.TaskResult.TaskStatus[message.status] === undefined ? message.status : $root.documentation.TaskResult.TaskStatus[message.status] : message.status;
            if (message.generatedFiles && message.generatedFiles.length) {
                object.generatedFiles = [];
                for (var j = 0; j < message.generatedFiles.length; ++j)
                    object.generatedFiles[j] = $root.documentation.DocumentationFile.toObject(message.generatedFiles[j], options);
            }
            if (message.stats != null && message.hasOwnProperty("stats"))
                object.stats = $root.documentation.GenerationStats.toObject(message.stats, options);
            if (message.commitMessage != null && message.hasOwnProperty("commitMessage"))
                object.commitMessage = message.commitMessage;
            if (message.commitSha != null && message.hasOwnProperty("commitSha"))
                object.commitSha = message.commitSha;
            if (message.pullRequestUrl != null && message.hasOwnProperty("pullRequestUrl"))
                object.pullRequestUrl = message.pullRequestUrl;
            if (message.errors && message.errors.length) {
                object.errors = [];
                for (var j = 0; j < message.errors.length; ++j)
                    object.errors[j] = $root.documentation.ErrorDetail.toObject(message.errors[j], options);
            }
            if (message.warnings && message.warnings.length) {
                object.warnings = [];
                for (var j = 0; j < message.warnings.length; ++j)
                    object.warnings[j] = message.warnings[j];
            }
            if (message.startedAt != null && message.hasOwnProperty("startedAt"))
                object.startedAt = $root.google.protobuf.Timestamp.toObject(message.startedAt, options);
            if (message.completedAt != null && message.hasOwnProperty("completedAt"))
                object.completedAt = $root.google.protobuf.Timestamp.toObject(message.completedAt, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                object.installationId = message.installationId;
            if (message.originalTask != null && message.hasOwnProperty("originalTask")) {
                object.originalTask = $root.documentation.TaskWrapper.toObject(message.originalTask, options);
                if (options.oneofs)
                    object._originalTask = "originalTask";
            }
            if (message.projectId != null && message.hasOwnProperty("projectId")) {
                object.projectId = message.projectId;
                if (options.oneofs)
                    object._projectId = "projectId";
            }
            if (message.repoId != null && message.hasOwnProperty("repoId"))
                object.repoId = message.repoId;
            return object;
        };

        /**
         * Converts this TaskResult to JSON.
         * @function toJSON
         * @memberof documentation.TaskResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskResult.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskResult
         * @function getTypeUrl
         * @memberof documentation.TaskResult
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskResult.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskResult";
        };

        /**
         * TaskStatus enum.
         * @name documentation.TaskResult.TaskStatus
         * @enum {number}
         * @property {number} SUCCESS=0 SUCCESS value
         * @property {number} PARTIAL_SUCCESS=1 PARTIAL_SUCCESS value
         * @property {number} FAILED=2 FAILED value
         * @property {number} CANCELLED=3 CANCELLED value
         * @property {number} TIMEOUT=4 TIMEOUT value
         */
        TaskResult.TaskStatus = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "SUCCESS"] = 0;
            values[valuesById[1] = "PARTIAL_SUCCESS"] = 1;
            values[valuesById[2] = "FAILED"] = 2;
            values[valuesById[3] = "CANCELLED"] = 3;
            values[valuesById[4] = "TIMEOUT"] = 4;
            return values;
        })();

        return TaskResult;
    })();

    documentation.PlatformSyncRequest = (function() {

        /**
         * Properties of a PlatformSyncRequest.
         * @memberof documentation
         * @interface IPlatformSyncRequest
         * @property {string|null} [installationId] PlatformSyncRequest installationId
         * @property {string|null} [deliveryId] PlatformSyncRequest deliveryId
         * @property {string|null} [userId] PlatformSyncRequest userId
         * @property {Array.<documentation.IInitRepository>|null} [repositories] PlatformSyncRequest repositories
         * @property {Array.<string>|null} [removedRepositoryIds] PlatformSyncRequest removedRepositoryIds
         * @property {boolean|null} [installationDeleted] PlatformSyncRequest installationDeleted
         */

        /**
         * Constructs a new PlatformSyncRequest.
         * @memberof documentation
         * @classdesc Represents a PlatformSyncRequest.
         * @implements IPlatformSyncRequest
         * @constructor
         * @param {documentation.IPlatformSyncRequest=} [properties] Properties to set
         */
        function PlatformSyncRequest(properties) {
            this.repositories = [];
            this.removedRepositoryIds = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PlatformSyncRequest installationId.
         * @member {string} installationId
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.installationId = "";

        /**
         * PlatformSyncRequest deliveryId.
         * @member {string} deliveryId
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.deliveryId = "";

        /**
         * PlatformSyncRequest userId.
         * @member {string} userId
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.userId = "";

        /**
         * PlatformSyncRequest repositories.
         * @member {Array.<documentation.IInitRepository>} repositories
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.repositories = $util.emptyArray;

        /**
         * PlatformSyncRequest removedRepositoryIds.
         * @member {Array.<string>} removedRepositoryIds
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.removedRepositoryIds = $util.emptyArray;

        /**
         * PlatformSyncRequest installationDeleted.
         * @member {boolean} installationDeleted
         * @memberof documentation.PlatformSyncRequest
         * @instance
         */
        PlatformSyncRequest.prototype.installationDeleted = false;

        /**
         * Creates a new PlatformSyncRequest instance using the specified properties.
         * @function create
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {documentation.IPlatformSyncRequest=} [properties] Properties to set
         * @returns {documentation.PlatformSyncRequest} PlatformSyncRequest instance
         */
        PlatformSyncRequest.create = function create(properties) {
            return new PlatformSyncRequest(properties);
        };

        /**
         * Encodes the specified PlatformSyncRequest message. Does not implicitly {@link documentation.PlatformSyncRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {documentation.IPlatformSyncRequest} message PlatformSyncRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlatformSyncRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.installationId != null && Object.hasOwnProperty.call(message, "installationId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.installationId);
            if (message.deliveryId != null && Object.hasOwnProperty.call(message, "deliveryId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.deliveryId);
            if (message.userId != null && Object.hasOwnProperty.call(message, "userId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.userId);
            if (message.repositories != null && message.repositories.length)
                for (var i = 0; i < message.repositories.length; ++i)
                    $root.documentation.InitRepository.encode(message.repositories[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.removedRepositoryIds != null && message.removedRepositoryIds.length)
                for (var i = 0; i < message.removedRepositoryIds.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.removedRepositoryIds[i]);
            if (message.installationDeleted != null && Object.hasOwnProperty.call(message, "installationDeleted"))
                writer.uint32(/* id 6, wireType 0 =*/48).bool(message.installationDeleted);
            return writer;
        };

        /**
         * Encodes the specified PlatformSyncRequest message, length delimited. Does not implicitly {@link documentation.PlatformSyncRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {documentation.IPlatformSyncRequest} message PlatformSyncRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PlatformSyncRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PlatformSyncRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.PlatformSyncRequest} PlatformSyncRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlatformSyncRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.PlatformSyncRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.installationId = reader.string();
                        break;
                    }
                case 2: {
                        message.deliveryId = reader.string();
                        break;
                    }
                case 3: {
                        message.userId = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.repositories && message.repositories.length))
                            message.repositories = [];
                        message.repositories.push($root.documentation.InitRepository.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 5: {
                        if (!(message.removedRepositoryIds && message.removedRepositoryIds.length))
                            message.removedRepositoryIds = [];
                        message.removedRepositoryIds.push(reader.string());
                        break;
                    }
                case 6: {
                        message.installationDeleted = reader.bool();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PlatformSyncRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.PlatformSyncRequest} PlatformSyncRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PlatformSyncRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PlatformSyncRequest message.
         * @function verify
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PlatformSyncRequest.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                if (!$util.isString(message.installationId))
                    return "installationId: string expected";
            if (message.deliveryId != null && message.hasOwnProperty("deliveryId"))
                if (!$util.isString(message.deliveryId))
                    return "deliveryId: string expected";
            if (message.userId != null && message.hasOwnProperty("userId"))
                if (!$util.isString(message.userId))
                    return "userId: string expected";
            if (message.repositories != null && message.hasOwnProperty("repositories")) {
                if (!Array.isArray(message.repositories))
                    return "repositories: array expected";
                for (var i = 0; i < message.repositories.length; ++i) {
                    var error = $root.documentation.InitRepository.verify(message.repositories[i], long + 1);
                    if (error)
                        return "repositories." + error;
                }
            }
            if (message.removedRepositoryIds != null && message.hasOwnProperty("removedRepositoryIds")) {
                if (!Array.isArray(message.removedRepositoryIds))
                    return "removedRepositoryIds: array expected";
                for (var i = 0; i < message.removedRepositoryIds.length; ++i)
                    if (!$util.isString(message.removedRepositoryIds[i]))
                        return "removedRepositoryIds: string[] expected";
            }
            if (message.installationDeleted != null && message.hasOwnProperty("installationDeleted"))
                if (typeof message.installationDeleted !== "boolean")
                    return "installationDeleted: boolean expected";
            return null;
        };

        /**
         * Creates a PlatformSyncRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.PlatformSyncRequest} PlatformSyncRequest
         */
        PlatformSyncRequest.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.PlatformSyncRequest)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.PlatformSyncRequest();
            if (object.installationId != null)
                message.installationId = String(object.installationId);
            if (object.deliveryId != null)
                message.deliveryId = String(object.deliveryId);
            if (object.userId != null)
                message.userId = String(object.userId);
            if (object.repositories) {
                if (!Array.isArray(object.repositories))
                    throw TypeError(".documentation.PlatformSyncRequest.repositories: array expected");
                message.repositories = [];
                for (var i = 0; i < object.repositories.length; ++i) {
                    if (typeof object.repositories[i] !== "object")
                        throw TypeError(".documentation.PlatformSyncRequest.repositories: object expected");
                    message.repositories[i] = $root.documentation.InitRepository.fromObject(object.repositories[i], long + 1);
                }
            }
            if (object.removedRepositoryIds) {
                if (!Array.isArray(object.removedRepositoryIds))
                    throw TypeError(".documentation.PlatformSyncRequest.removedRepositoryIds: array expected");
                message.removedRepositoryIds = [];
                for (var i = 0; i < object.removedRepositoryIds.length; ++i)
                    message.removedRepositoryIds[i] = String(object.removedRepositoryIds[i]);
            }
            if (object.installationDeleted != null)
                message.installationDeleted = Boolean(object.installationDeleted);
            return message;
        };

        /**
         * Creates a plain object from a PlatformSyncRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {documentation.PlatformSyncRequest} message PlatformSyncRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PlatformSyncRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.repositories = [];
                object.removedRepositoryIds = [];
            }
            if (options.defaults) {
                object.installationId = "";
                object.deliveryId = "";
                object.userId = "";
                object.installationDeleted = false;
            }
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                object.installationId = message.installationId;
            if (message.deliveryId != null && message.hasOwnProperty("deliveryId"))
                object.deliveryId = message.deliveryId;
            if (message.userId != null && message.hasOwnProperty("userId"))
                object.userId = message.userId;
            if (message.repositories && message.repositories.length) {
                object.repositories = [];
                for (var j = 0; j < message.repositories.length; ++j)
                    object.repositories[j] = $root.documentation.InitRepository.toObject(message.repositories[j], options);
            }
            if (message.removedRepositoryIds && message.removedRepositoryIds.length) {
                object.removedRepositoryIds = [];
                for (var j = 0; j < message.removedRepositoryIds.length; ++j)
                    object.removedRepositoryIds[j] = message.removedRepositoryIds[j];
            }
            if (message.installationDeleted != null && message.hasOwnProperty("installationDeleted"))
                object.installationDeleted = message.installationDeleted;
            return object;
        };

        /**
         * Converts this PlatformSyncRequest to JSON.
         * @function toJSON
         * @memberof documentation.PlatformSyncRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PlatformSyncRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PlatformSyncRequest
         * @function getTypeUrl
         * @memberof documentation.PlatformSyncRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PlatformSyncRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.PlatformSyncRequest";
        };

        return PlatformSyncRequest;
    })();

    documentation.InitializeRequest = (function() {

        /**
         * Properties of an InitializeRequest.
         * @memberof documentation
         * @interface IInitializeRequest
         * @property {string|null} [installationId] InitializeRequest installationId
         * @property {string|null} [repositoryFullName] InitializeRequest repositoryFullName
         * @property {string|null} [configId] InitializeRequest configId
         */

        /**
         * Constructs a new InitializeRequest.
         * @memberof documentation
         * @classdesc Represents an InitializeRequest.
         * @implements IInitializeRequest
         * @constructor
         * @param {documentation.IInitializeRequest=} [properties] Properties to set
         */
        function InitializeRequest(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InitializeRequest installationId.
         * @member {string} installationId
         * @memberof documentation.InitializeRequest
         * @instance
         */
        InitializeRequest.prototype.installationId = "";

        /**
         * InitializeRequest repositoryFullName.
         * @member {string} repositoryFullName
         * @memberof documentation.InitializeRequest
         * @instance
         */
        InitializeRequest.prototype.repositoryFullName = "";

        /**
         * InitializeRequest configId.
         * @member {string|null|undefined} configId
         * @memberof documentation.InitializeRequest
         * @instance
         */
        InitializeRequest.prototype.configId = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(InitializeRequest.prototype, "_configId", {
            get: $util.oneOfGetter($oneOfFields = ["configId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new InitializeRequest instance using the specified properties.
         * @function create
         * @memberof documentation.InitializeRequest
         * @static
         * @param {documentation.IInitializeRequest=} [properties] Properties to set
         * @returns {documentation.InitializeRequest} InitializeRequest instance
         */
        InitializeRequest.create = function create(properties) {
            return new InitializeRequest(properties);
        };

        /**
         * Encodes the specified InitializeRequest message. Does not implicitly {@link documentation.InitializeRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.InitializeRequest
         * @static
         * @param {documentation.IInitializeRequest} message InitializeRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.installationId != null && Object.hasOwnProperty.call(message, "installationId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.installationId);
            if (message.repositoryFullName != null && Object.hasOwnProperty.call(message, "repositoryFullName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.repositoryFullName);
            if (message.configId != null && Object.hasOwnProperty.call(message, "configId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.configId);
            return writer;
        };

        /**
         * Encodes the specified InitializeRequest message, length delimited. Does not implicitly {@link documentation.InitializeRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InitializeRequest
         * @static
         * @param {documentation.IInitializeRequest} message InitializeRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InitializeRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InitializeRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InitializeRequest} InitializeRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InitializeRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.installationId = reader.string();
                        break;
                    }
                case 2: {
                        message.repositoryFullName = reader.string();
                        break;
                    }
                case 3: {
                        message.configId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InitializeRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InitializeRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InitializeRequest} InitializeRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InitializeRequest message.
         * @function verify
         * @memberof documentation.InitializeRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InitializeRequest.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                if (!$util.isString(message.installationId))
                    return "installationId: string expected";
            if (message.repositoryFullName != null && message.hasOwnProperty("repositoryFullName"))
                if (!$util.isString(message.repositoryFullName))
                    return "repositoryFullName: string expected";
            if (message.configId != null && message.hasOwnProperty("configId")) {
                properties._configId = 1;
                if (!$util.isString(message.configId))
                    return "configId: string expected";
            }
            return null;
        };

        /**
         * Creates an InitializeRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InitializeRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InitializeRequest} InitializeRequest
         */
        InitializeRequest.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.InitializeRequest)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.InitializeRequest();
            if (object.installationId != null)
                message.installationId = String(object.installationId);
            if (object.repositoryFullName != null)
                message.repositoryFullName = String(object.repositoryFullName);
            if (object.configId != null)
                message.configId = String(object.configId);
            return message;
        };

        /**
         * Creates a plain object from an InitializeRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InitializeRequest
         * @static
         * @param {documentation.InitializeRequest} message InitializeRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InitializeRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.installationId = "";
                object.repositoryFullName = "";
            }
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                object.installationId = message.installationId;
            if (message.repositoryFullName != null && message.hasOwnProperty("repositoryFullName"))
                object.repositoryFullName = message.repositoryFullName;
            if (message.configId != null && message.hasOwnProperty("configId")) {
                object.configId = message.configId;
                if (options.oneofs)
                    object._configId = "configId";
            }
            return object;
        };

        /**
         * Converts this InitializeRequest to JSON.
         * @function toJSON
         * @memberof documentation.InitializeRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InitializeRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InitializeRequest
         * @function getTypeUrl
         * @memberof documentation.InitializeRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InitializeRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InitializeRequest";
        };

        return InitializeRequest;
    })();

    documentation.InitializeResponse = (function() {

        /**
         * Properties of an InitializeResponse.
         * @memberof documentation
         * @interface IInitializeResponse
         * @property {string|null} [taskId] InitializeResponse taskId
         * @property {string|null} [queuePosition] InitializeResponse queuePosition
         * @property {google.protobuf.ITimestamp|null} [estimatedCompletion] InitializeResponse estimatedCompletion
         */

        /**
         * Constructs a new InitializeResponse.
         * @memberof documentation
         * @classdesc Represents an InitializeResponse.
         * @implements IInitializeResponse
         * @constructor
         * @param {documentation.IInitializeResponse=} [properties] Properties to set
         */
        function InitializeResponse(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InitializeResponse taskId.
         * @member {string} taskId
         * @memberof documentation.InitializeResponse
         * @instance
         */
        InitializeResponse.prototype.taskId = "";

        /**
         * InitializeResponse queuePosition.
         * @member {string} queuePosition
         * @memberof documentation.InitializeResponse
         * @instance
         */
        InitializeResponse.prototype.queuePosition = "";

        /**
         * InitializeResponse estimatedCompletion.
         * @member {google.protobuf.ITimestamp|null|undefined} estimatedCompletion
         * @memberof documentation.InitializeResponse
         * @instance
         */
        InitializeResponse.prototype.estimatedCompletion = null;

        /**
         * Creates a new InitializeResponse instance using the specified properties.
         * @function create
         * @memberof documentation.InitializeResponse
         * @static
         * @param {documentation.IInitializeResponse=} [properties] Properties to set
         * @returns {documentation.InitializeResponse} InitializeResponse instance
         */
        InitializeResponse.create = function create(properties) {
            return new InitializeResponse(properties);
        };

        /**
         * Encodes the specified InitializeResponse message. Does not implicitly {@link documentation.InitializeResponse.verify|verify} messages.
         * @function encode
         * @memberof documentation.InitializeResponse
         * @static
         * @param {documentation.IInitializeResponse} message InitializeResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            if (message.queuePosition != null && Object.hasOwnProperty.call(message, "queuePosition"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.queuePosition);
            if (message.estimatedCompletion != null && Object.hasOwnProperty.call(message, "estimatedCompletion"))
                $root.google.protobuf.Timestamp.encode(message.estimatedCompletion, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified InitializeResponse message, length delimited. Does not implicitly {@link documentation.InitializeResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InitializeResponse
         * @static
         * @param {documentation.IInitializeResponse} message InitializeResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InitializeResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InitializeResponse message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InitializeResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InitializeResponse} InitializeResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InitializeResponse();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                case 2: {
                        message.queuePosition = reader.string();
                        break;
                    }
                case 3: {
                        message.estimatedCompletion = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InitializeResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InitializeResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InitializeResponse} InitializeResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InitializeResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InitializeResponse message.
         * @function verify
         * @memberof documentation.InitializeResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InitializeResponse.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            if (message.queuePosition != null && message.hasOwnProperty("queuePosition"))
                if (!$util.isString(message.queuePosition))
                    return "queuePosition: string expected";
            if (message.estimatedCompletion != null && message.hasOwnProperty("estimatedCompletion")) {
                var error = $root.google.protobuf.Timestamp.verify(message.estimatedCompletion, long + 1);
                if (error)
                    return "estimatedCompletion." + error;
            }
            return null;
        };

        /**
         * Creates an InitializeResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InitializeResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InitializeResponse} InitializeResponse
         */
        InitializeResponse.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.InitializeResponse)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.InitializeResponse();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            if (object.queuePosition != null)
                message.queuePosition = String(object.queuePosition);
            if (object.estimatedCompletion != null) {
                if (typeof object.estimatedCompletion !== "object")
                    throw TypeError(".documentation.InitializeResponse.estimatedCompletion: object expected");
                message.estimatedCompletion = $root.google.protobuf.Timestamp.fromObject(object.estimatedCompletion, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from an InitializeResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InitializeResponse
         * @static
         * @param {documentation.InitializeResponse} message InitializeResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InitializeResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.taskId = "";
                object.queuePosition = "";
                object.estimatedCompletion = null;
            }
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            if (message.queuePosition != null && message.hasOwnProperty("queuePosition"))
                object.queuePosition = message.queuePosition;
            if (message.estimatedCompletion != null && message.hasOwnProperty("estimatedCompletion"))
                object.estimatedCompletion = $root.google.protobuf.Timestamp.toObject(message.estimatedCompletion, options);
            return object;
        };

        /**
         * Converts this InitializeResponse to JSON.
         * @function toJSON
         * @memberof documentation.InitializeResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InitializeResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InitializeResponse
         * @function getTypeUrl
         * @memberof documentation.InitializeResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InitializeResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InitializeResponse";
        };

        return InitializeResponse;
    })();

    documentation.UpdateRequest = (function() {

        /**
         * Properties of an UpdateRequest.
         * @memberof documentation
         * @interface IUpdateRequest
         * @property {string|null} [installationId] UpdateRequest installationId
         * @property {string|null} [repositoryFullName] UpdateRequest repositoryFullName
         * @property {string|null} [commitSha] UpdateRequest commitSha
         * @property {string|null} [configId] UpdateRequest configId
         */

        /**
         * Constructs a new UpdateRequest.
         * @memberof documentation
         * @classdesc Represents an UpdateRequest.
         * @implements IUpdateRequest
         * @constructor
         * @param {documentation.IUpdateRequest=} [properties] Properties to set
         */
        function UpdateRequest(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateRequest installationId.
         * @member {string} installationId
         * @memberof documentation.UpdateRequest
         * @instance
         */
        UpdateRequest.prototype.installationId = "";

        /**
         * UpdateRequest repositoryFullName.
         * @member {string} repositoryFullName
         * @memberof documentation.UpdateRequest
         * @instance
         */
        UpdateRequest.prototype.repositoryFullName = "";

        /**
         * UpdateRequest commitSha.
         * @member {string} commitSha
         * @memberof documentation.UpdateRequest
         * @instance
         */
        UpdateRequest.prototype.commitSha = "";

        /**
         * UpdateRequest configId.
         * @member {string|null|undefined} configId
         * @memberof documentation.UpdateRequest
         * @instance
         */
        UpdateRequest.prototype.configId = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(UpdateRequest.prototype, "_configId", {
            get: $util.oneOfGetter($oneOfFields = ["configId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new UpdateRequest instance using the specified properties.
         * @function create
         * @memberof documentation.UpdateRequest
         * @static
         * @param {documentation.IUpdateRequest=} [properties] Properties to set
         * @returns {documentation.UpdateRequest} UpdateRequest instance
         */
        UpdateRequest.create = function create(properties) {
            return new UpdateRequest(properties);
        };

        /**
         * Encodes the specified UpdateRequest message. Does not implicitly {@link documentation.UpdateRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.UpdateRequest
         * @static
         * @param {documentation.IUpdateRequest} message UpdateRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.installationId != null && Object.hasOwnProperty.call(message, "installationId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.installationId);
            if (message.repositoryFullName != null && Object.hasOwnProperty.call(message, "repositoryFullName"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.repositoryFullName);
            if (message.commitSha != null && Object.hasOwnProperty.call(message, "commitSha"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.commitSha);
            if (message.configId != null && Object.hasOwnProperty.call(message, "configId"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.configId);
            return writer;
        };

        /**
         * Encodes the specified UpdateRequest message, length delimited. Does not implicitly {@link documentation.UpdateRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.UpdateRequest
         * @static
         * @param {documentation.IUpdateRequest} message UpdateRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.UpdateRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.UpdateRequest} UpdateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.UpdateRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.installationId = reader.string();
                        break;
                    }
                case 2: {
                        message.repositoryFullName = reader.string();
                        break;
                    }
                case 3: {
                        message.commitSha = reader.string();
                        break;
                    }
                case 4: {
                        message.configId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.UpdateRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.UpdateRequest} UpdateRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateRequest message.
         * @function verify
         * @memberof documentation.UpdateRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateRequest.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                if (!$util.isString(message.installationId))
                    return "installationId: string expected";
            if (message.repositoryFullName != null && message.hasOwnProperty("repositoryFullName"))
                if (!$util.isString(message.repositoryFullName))
                    return "repositoryFullName: string expected";
            if (message.commitSha != null && message.hasOwnProperty("commitSha"))
                if (!$util.isString(message.commitSha))
                    return "commitSha: string expected";
            if (message.configId != null && message.hasOwnProperty("configId")) {
                properties._configId = 1;
                if (!$util.isString(message.configId))
                    return "configId: string expected";
            }
            return null;
        };

        /**
         * Creates an UpdateRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.UpdateRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.UpdateRequest} UpdateRequest
         */
        UpdateRequest.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.UpdateRequest)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.UpdateRequest();
            if (object.installationId != null)
                message.installationId = String(object.installationId);
            if (object.repositoryFullName != null)
                message.repositoryFullName = String(object.repositoryFullName);
            if (object.commitSha != null)
                message.commitSha = String(object.commitSha);
            if (object.configId != null)
                message.configId = String(object.configId);
            return message;
        };

        /**
         * Creates a plain object from an UpdateRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.UpdateRequest
         * @static
         * @param {documentation.UpdateRequest} message UpdateRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.installationId = "";
                object.repositoryFullName = "";
                object.commitSha = "";
            }
            if (message.installationId != null && message.hasOwnProperty("installationId"))
                object.installationId = message.installationId;
            if (message.repositoryFullName != null && message.hasOwnProperty("repositoryFullName"))
                object.repositoryFullName = message.repositoryFullName;
            if (message.commitSha != null && message.hasOwnProperty("commitSha"))
                object.commitSha = message.commitSha;
            if (message.configId != null && message.hasOwnProperty("configId")) {
                object.configId = message.configId;
                if (options.oneofs)
                    object._configId = "configId";
            }
            return object;
        };

        /**
         * Converts this UpdateRequest to JSON.
         * @function toJSON
         * @memberof documentation.UpdateRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateRequest
         * @function getTypeUrl
         * @memberof documentation.UpdateRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.UpdateRequest";
        };

        return UpdateRequest;
    })();

    documentation.UpdateResponse = (function() {

        /**
         * Properties of an UpdateResponse.
         * @memberof documentation
         * @interface IUpdateResponse
         * @property {string|null} [taskId] UpdateResponse taskId
         * @property {string|null} [queuePosition] UpdateResponse queuePosition
         */

        /**
         * Constructs a new UpdateResponse.
         * @memberof documentation
         * @classdesc Represents an UpdateResponse.
         * @implements IUpdateResponse
         * @constructor
         * @param {documentation.IUpdateResponse=} [properties] Properties to set
         */
        function UpdateResponse(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * UpdateResponse taskId.
         * @member {string} taskId
         * @memberof documentation.UpdateResponse
         * @instance
         */
        UpdateResponse.prototype.taskId = "";

        /**
         * UpdateResponse queuePosition.
         * @member {string} queuePosition
         * @memberof documentation.UpdateResponse
         * @instance
         */
        UpdateResponse.prototype.queuePosition = "";

        /**
         * Creates a new UpdateResponse instance using the specified properties.
         * @function create
         * @memberof documentation.UpdateResponse
         * @static
         * @param {documentation.IUpdateResponse=} [properties] Properties to set
         * @returns {documentation.UpdateResponse} UpdateResponse instance
         */
        UpdateResponse.create = function create(properties) {
            return new UpdateResponse(properties);
        };

        /**
         * Encodes the specified UpdateResponse message. Does not implicitly {@link documentation.UpdateResponse.verify|verify} messages.
         * @function encode
         * @memberof documentation.UpdateResponse
         * @static
         * @param {documentation.IUpdateResponse} message UpdateResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            if (message.queuePosition != null && Object.hasOwnProperty.call(message, "queuePosition"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.queuePosition);
            return writer;
        };

        /**
         * Encodes the specified UpdateResponse message, length delimited. Does not implicitly {@link documentation.UpdateResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.UpdateResponse
         * @static
         * @param {documentation.IUpdateResponse} message UpdateResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        UpdateResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an UpdateResponse message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.UpdateResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.UpdateResponse} UpdateResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.UpdateResponse();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                case 2: {
                        message.queuePosition = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an UpdateResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.UpdateResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.UpdateResponse} UpdateResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        UpdateResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an UpdateResponse message.
         * @function verify
         * @memberof documentation.UpdateResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        UpdateResponse.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            if (message.queuePosition != null && message.hasOwnProperty("queuePosition"))
                if (!$util.isString(message.queuePosition))
                    return "queuePosition: string expected";
            return null;
        };

        /**
         * Creates an UpdateResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.UpdateResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.UpdateResponse} UpdateResponse
         */
        UpdateResponse.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.UpdateResponse)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.UpdateResponse();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            if (object.queuePosition != null)
                message.queuePosition = String(object.queuePosition);
            return message;
        };

        /**
         * Creates a plain object from an UpdateResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.UpdateResponse
         * @static
         * @param {documentation.UpdateResponse} message UpdateResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        UpdateResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.taskId = "";
                object.queuePosition = "";
            }
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            if (message.queuePosition != null && message.hasOwnProperty("queuePosition"))
                object.queuePosition = message.queuePosition;
            return object;
        };

        /**
         * Converts this UpdateResponse to JSON.
         * @function toJSON
         * @memberof documentation.UpdateResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        UpdateResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for UpdateResponse
         * @function getTypeUrl
         * @memberof documentation.UpdateResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        UpdateResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.UpdateResponse";
        };

        return UpdateResponse;
    })();

    documentation.TaskStatusRequest = (function() {

        /**
         * Properties of a TaskStatusRequest.
         * @memberof documentation
         * @interface ITaskStatusRequest
         * @property {string|null} [taskId] TaskStatusRequest taskId
         */

        /**
         * Constructs a new TaskStatusRequest.
         * @memberof documentation
         * @classdesc Represents a TaskStatusRequest.
         * @implements ITaskStatusRequest
         * @constructor
         * @param {documentation.ITaskStatusRequest=} [properties] Properties to set
         */
        function TaskStatusRequest(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskStatusRequest taskId.
         * @member {string} taskId
         * @memberof documentation.TaskStatusRequest
         * @instance
         */
        TaskStatusRequest.prototype.taskId = "";

        /**
         * Creates a new TaskStatusRequest instance using the specified properties.
         * @function create
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {documentation.ITaskStatusRequest=} [properties] Properties to set
         * @returns {documentation.TaskStatusRequest} TaskStatusRequest instance
         */
        TaskStatusRequest.create = function create(properties) {
            return new TaskStatusRequest(properties);
        };

        /**
         * Encodes the specified TaskStatusRequest message. Does not implicitly {@link documentation.TaskStatusRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {documentation.ITaskStatusRequest} message TaskStatusRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskStatusRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            return writer;
        };

        /**
         * Encodes the specified TaskStatusRequest message, length delimited. Does not implicitly {@link documentation.TaskStatusRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {documentation.ITaskStatusRequest} message TaskStatusRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskStatusRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskStatusRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskStatusRequest} TaskStatusRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskStatusRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskStatusRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskStatusRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskStatusRequest} TaskStatusRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskStatusRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskStatusRequest message.
         * @function verify
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskStatusRequest.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            return null;
        };

        /**
         * Creates a TaskStatusRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskStatusRequest} TaskStatusRequest
         */
        TaskStatusRequest.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.TaskStatusRequest)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.TaskStatusRequest();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            return message;
        };

        /**
         * Creates a plain object from a TaskStatusRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {documentation.TaskStatusRequest} message TaskStatusRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskStatusRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.taskId = "";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            return object;
        };

        /**
         * Converts this TaskStatusRequest to JSON.
         * @function toJSON
         * @memberof documentation.TaskStatusRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskStatusRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskStatusRequest
         * @function getTypeUrl
         * @memberof documentation.TaskStatusRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskStatusRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskStatusRequest";
        };

        return TaskStatusRequest;
    })();

    documentation.TaskStatusResponse = (function() {

        /**
         * Properties of a TaskStatusResponse.
         * @memberof documentation
         * @interface ITaskStatusResponse
         * @property {string|null} [taskId] TaskStatusResponse taskId
         * @property {documentation.TaskResult.TaskStatus|null} [status] TaskStatusResponse status
         * @property {number|null} [progressPercentage] TaskStatusResponse progressPercentage
         * @property {google.protobuf.ITimestamp|null} [estimatedCompletion] TaskStatusResponse estimatedCompletion
         * @property {Array.<string>|null} [currentOperations] TaskStatusResponse currentOperations
         * @property {documentation.ITaskResult|null} [result] TaskStatusResponse result
         */

        /**
         * Constructs a new TaskStatusResponse.
         * @memberof documentation
         * @classdesc Represents a TaskStatusResponse.
         * @implements ITaskStatusResponse
         * @constructor
         * @param {documentation.ITaskStatusResponse=} [properties] Properties to set
         */
        function TaskStatusResponse(properties) {
            this.currentOperations = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * TaskStatusResponse taskId.
         * @member {string} taskId
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.taskId = "";

        /**
         * TaskStatusResponse status.
         * @member {documentation.TaskResult.TaskStatus} status
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.status = 0;

        /**
         * TaskStatusResponse progressPercentage.
         * @member {number} progressPercentage
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.progressPercentage = 0;

        /**
         * TaskStatusResponse estimatedCompletion.
         * @member {google.protobuf.ITimestamp|null|undefined} estimatedCompletion
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.estimatedCompletion = null;

        /**
         * TaskStatusResponse currentOperations.
         * @member {Array.<string>} currentOperations
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.currentOperations = $util.emptyArray;

        /**
         * TaskStatusResponse result.
         * @member {documentation.ITaskResult|null|undefined} result
         * @memberof documentation.TaskStatusResponse
         * @instance
         */
        TaskStatusResponse.prototype.result = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(TaskStatusResponse.prototype, "_result", {
            get: $util.oneOfGetter($oneOfFields = ["result"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new TaskStatusResponse instance using the specified properties.
         * @function create
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {documentation.ITaskStatusResponse=} [properties] Properties to set
         * @returns {documentation.TaskStatusResponse} TaskStatusResponse instance
         */
        TaskStatusResponse.create = function create(properties) {
            return new TaskStatusResponse(properties);
        };

        /**
         * Encodes the specified TaskStatusResponse message. Does not implicitly {@link documentation.TaskStatusResponse.verify|verify} messages.
         * @function encode
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {documentation.ITaskStatusResponse} message TaskStatusResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskStatusResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            if (message.status != null && Object.hasOwnProperty.call(message, "status"))
                writer.uint32(/* id 2, wireType 0 =*/16).int32(message.status);
            if (message.progressPercentage != null && Object.hasOwnProperty.call(message, "progressPercentage"))
                writer.uint32(/* id 3, wireType 1 =*/25).double(message.progressPercentage);
            if (message.estimatedCompletion != null && Object.hasOwnProperty.call(message, "estimatedCompletion"))
                $root.google.protobuf.Timestamp.encode(message.estimatedCompletion, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.currentOperations != null && message.currentOperations.length)
                for (var i = 0; i < message.currentOperations.length; ++i)
                    writer.uint32(/* id 5, wireType 2 =*/42).string(message.currentOperations[i]);
            if (message.result != null && Object.hasOwnProperty.call(message, "result"))
                $root.documentation.TaskResult.encode(message.result, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified TaskStatusResponse message, length delimited. Does not implicitly {@link documentation.TaskStatusResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {documentation.ITaskStatusResponse} message TaskStatusResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TaskStatusResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a TaskStatusResponse message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.TaskStatusResponse} TaskStatusResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskStatusResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.TaskStatusResponse();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                case 2: {
                        message.status = reader.int32();
                        break;
                    }
                case 3: {
                        message.progressPercentage = reader.double();
                        break;
                    }
                case 4: {
                        message.estimatedCompletion = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        if (!(message.currentOperations && message.currentOperations.length))
                            message.currentOperations = [];
                        message.currentOperations.push(reader.string());
                        break;
                    }
                case 6: {
                        message.result = $root.documentation.TaskResult.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a TaskStatusResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.TaskStatusResponse} TaskStatusResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TaskStatusResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TaskStatusResponse message.
         * @function verify
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TaskStatusResponse.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            if (message.status != null && message.hasOwnProperty("status"))
                switch (message.status) {
                default:
                    return "status: enum value expected";
                case 0:
                case 1:
                case 2:
                case 3:
                case 4:
                    break;
                }
            if (message.progressPercentage != null && message.hasOwnProperty("progressPercentage"))
                if (typeof message.progressPercentage !== "number")
                    return "progressPercentage: number expected";
            if (message.estimatedCompletion != null && message.hasOwnProperty("estimatedCompletion")) {
                var error = $root.google.protobuf.Timestamp.verify(message.estimatedCompletion, long + 1);
                if (error)
                    return "estimatedCompletion." + error;
            }
            if (message.currentOperations != null && message.hasOwnProperty("currentOperations")) {
                if (!Array.isArray(message.currentOperations))
                    return "currentOperations: array expected";
                for (var i = 0; i < message.currentOperations.length; ++i)
                    if (!$util.isString(message.currentOperations[i]))
                        return "currentOperations: string[] expected";
            }
            if (message.result != null && message.hasOwnProperty("result")) {
                properties._result = 1;
                {
                    var error = $root.documentation.TaskResult.verify(message.result, long + 1);
                    if (error)
                        return "result." + error;
                }
            }
            return null;
        };

        /**
         * Creates a TaskStatusResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.TaskStatusResponse} TaskStatusResponse
         */
        TaskStatusResponse.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.TaskStatusResponse)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.TaskStatusResponse();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            switch (object.status) {
            default:
                if (typeof object.status === "number") {
                    message.status = object.status;
                    break;
                }
                break;
            case "SUCCESS":
            case 0:
                message.status = 0;
                break;
            case "PARTIAL_SUCCESS":
            case 1:
                message.status = 1;
                break;
            case "FAILED":
            case 2:
                message.status = 2;
                break;
            case "CANCELLED":
            case 3:
                message.status = 3;
                break;
            case "TIMEOUT":
            case 4:
                message.status = 4;
                break;
            }
            if (object.progressPercentage != null)
                message.progressPercentage = Number(object.progressPercentage);
            if (object.estimatedCompletion != null) {
                if (typeof object.estimatedCompletion !== "object")
                    throw TypeError(".documentation.TaskStatusResponse.estimatedCompletion: object expected");
                message.estimatedCompletion = $root.google.protobuf.Timestamp.fromObject(object.estimatedCompletion, long + 1);
            }
            if (object.currentOperations) {
                if (!Array.isArray(object.currentOperations))
                    throw TypeError(".documentation.TaskStatusResponse.currentOperations: array expected");
                message.currentOperations = [];
                for (var i = 0; i < object.currentOperations.length; ++i)
                    message.currentOperations[i] = String(object.currentOperations[i]);
            }
            if (object.result != null) {
                if (typeof object.result !== "object")
                    throw TypeError(".documentation.TaskStatusResponse.result: object expected");
                message.result = $root.documentation.TaskResult.fromObject(object.result, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a TaskStatusResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {documentation.TaskStatusResponse} message TaskStatusResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TaskStatusResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.currentOperations = [];
            if (options.defaults) {
                object.taskId = "";
                object.status = options.enums === String ? "SUCCESS" : 0;
                object.progressPercentage = 0;
                object.estimatedCompletion = null;
            }
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            if (message.status != null && message.hasOwnProperty("status"))
                object.status = options.enums === String ? $root.documentation.TaskResult.TaskStatus[message.status] === undefined ? message.status : $root.documentation.TaskResult.TaskStatus[message.status] : message.status;
            if (message.progressPercentage != null && message.hasOwnProperty("progressPercentage"))
                object.progressPercentage = options.json && !isFinite(message.progressPercentage) ? String(message.progressPercentage) : message.progressPercentage;
            if (message.estimatedCompletion != null && message.hasOwnProperty("estimatedCompletion"))
                object.estimatedCompletion = $root.google.protobuf.Timestamp.toObject(message.estimatedCompletion, options);
            if (message.currentOperations && message.currentOperations.length) {
                object.currentOperations = [];
                for (var j = 0; j < message.currentOperations.length; ++j)
                    object.currentOperations[j] = message.currentOperations[j];
            }
            if (message.result != null && message.hasOwnProperty("result")) {
                object.result = $root.documentation.TaskResult.toObject(message.result, options);
                if (options.oneofs)
                    object._result = "result";
            }
            return object;
        };

        /**
         * Converts this TaskStatusResponse to JSON.
         * @function toJSON
         * @memberof documentation.TaskStatusResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TaskStatusResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for TaskStatusResponse
         * @function getTypeUrl
         * @memberof documentation.TaskStatusResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        TaskStatusResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.TaskStatusResponse";
        };

        return TaskStatusResponse;
    })();

    documentation.CancelTaskRequest = (function() {

        /**
         * Properties of a CancelTaskRequest.
         * @memberof documentation
         * @interface ICancelTaskRequest
         * @property {string|null} [taskId] CancelTaskRequest taskId
         */

        /**
         * Constructs a new CancelTaskRequest.
         * @memberof documentation
         * @classdesc Represents a CancelTaskRequest.
         * @implements ICancelTaskRequest
         * @constructor
         * @param {documentation.ICancelTaskRequest=} [properties] Properties to set
         */
        function CancelTaskRequest(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CancelTaskRequest taskId.
         * @member {string} taskId
         * @memberof documentation.CancelTaskRequest
         * @instance
         */
        CancelTaskRequest.prototype.taskId = "";

        /**
         * Creates a new CancelTaskRequest instance using the specified properties.
         * @function create
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {documentation.ICancelTaskRequest=} [properties] Properties to set
         * @returns {documentation.CancelTaskRequest} CancelTaskRequest instance
         */
        CancelTaskRequest.create = function create(properties) {
            return new CancelTaskRequest(properties);
        };

        /**
         * Encodes the specified CancelTaskRequest message. Does not implicitly {@link documentation.CancelTaskRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {documentation.ICancelTaskRequest} message CancelTaskRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CancelTaskRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            return writer;
        };

        /**
         * Encodes the specified CancelTaskRequest message, length delimited. Does not implicitly {@link documentation.CancelTaskRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {documentation.ICancelTaskRequest} message CancelTaskRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CancelTaskRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CancelTaskRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CancelTaskRequest} CancelTaskRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CancelTaskRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CancelTaskRequest();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CancelTaskRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CancelTaskRequest} CancelTaskRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CancelTaskRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CancelTaskRequest message.
         * @function verify
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CancelTaskRequest.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            return null;
        };

        /**
         * Creates a CancelTaskRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CancelTaskRequest} CancelTaskRequest
         */
        CancelTaskRequest.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.CancelTaskRequest)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.CancelTaskRequest();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            return message;
        };

        /**
         * Creates a plain object from a CancelTaskRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {documentation.CancelTaskRequest} message CancelTaskRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CancelTaskRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults)
                object.taskId = "";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            return object;
        };

        /**
         * Converts this CancelTaskRequest to JSON.
         * @function toJSON
         * @memberof documentation.CancelTaskRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CancelTaskRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CancelTaskRequest
         * @function getTypeUrl
         * @memberof documentation.CancelTaskRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CancelTaskRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CancelTaskRequest";
        };

        return CancelTaskRequest;
    })();

    documentation.CancelTaskResponse = (function() {

        /**
         * Properties of a CancelTaskResponse.
         * @memberof documentation
         * @interface ICancelTaskResponse
         * @property {boolean|null} [success] CancelTaskResponse success
         * @property {string|null} [message] CancelTaskResponse message
         */

        /**
         * Constructs a new CancelTaskResponse.
         * @memberof documentation
         * @classdesc Represents a CancelTaskResponse.
         * @implements ICancelTaskResponse
         * @constructor
         * @param {documentation.ICancelTaskResponse=} [properties] Properties to set
         */
        function CancelTaskResponse(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CancelTaskResponse success.
         * @member {boolean} success
         * @memberof documentation.CancelTaskResponse
         * @instance
         */
        CancelTaskResponse.prototype.success = false;

        /**
         * CancelTaskResponse message.
         * @member {string} message
         * @memberof documentation.CancelTaskResponse
         * @instance
         */
        CancelTaskResponse.prototype.message = "";

        /**
         * Creates a new CancelTaskResponse instance using the specified properties.
         * @function create
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {documentation.ICancelTaskResponse=} [properties] Properties to set
         * @returns {documentation.CancelTaskResponse} CancelTaskResponse instance
         */
        CancelTaskResponse.create = function create(properties) {
            return new CancelTaskResponse(properties);
        };

        /**
         * Encodes the specified CancelTaskResponse message. Does not implicitly {@link documentation.CancelTaskResponse.verify|verify} messages.
         * @function encode
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {documentation.ICancelTaskResponse} message CancelTaskResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CancelTaskResponse.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.success != null && Object.hasOwnProperty.call(message, "success"))
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.success);
            if (message.message != null && Object.hasOwnProperty.call(message, "message"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            return writer;
        };

        /**
         * Encodes the specified CancelTaskResponse message, length delimited. Does not implicitly {@link documentation.CancelTaskResponse.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {documentation.ICancelTaskResponse} message CancelTaskResponse message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CancelTaskResponse.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CancelTaskResponse message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CancelTaskResponse} CancelTaskResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CancelTaskResponse.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CancelTaskResponse();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.success = reader.bool();
                        break;
                    }
                case 2: {
                        message.message = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CancelTaskResponse message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CancelTaskResponse} CancelTaskResponse
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CancelTaskResponse.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CancelTaskResponse message.
         * @function verify
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CancelTaskResponse.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.success != null && message.hasOwnProperty("success"))
                if (typeof message.success !== "boolean")
                    return "success: boolean expected";
            if (message.message != null && message.hasOwnProperty("message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            return null;
        };

        /**
         * Creates a CancelTaskResponse message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CancelTaskResponse} CancelTaskResponse
         */
        CancelTaskResponse.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.CancelTaskResponse)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.CancelTaskResponse();
            if (object.success != null)
                message.success = Boolean(object.success);
            if (object.message != null)
                message.message = String(object.message);
            return message;
        };

        /**
         * Creates a plain object from a CancelTaskResponse message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {documentation.CancelTaskResponse} message CancelTaskResponse
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CancelTaskResponse.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.success = false;
                object.message = "";
            }
            if (message.success != null && message.hasOwnProperty("success"))
                object.success = message.success;
            if (message.message != null && message.hasOwnProperty("message"))
                object.message = message.message;
            return object;
        };

        /**
         * Converts this CancelTaskResponse to JSON.
         * @function toJSON
         * @memberof documentation.CancelTaskResponse
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CancelTaskResponse.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CancelTaskResponse
         * @function getTypeUrl
         * @memberof documentation.CancelTaskResponse
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CancelTaskResponse.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CancelTaskResponse";
        };

        return CancelTaskResponse;
    })();

    documentation.WebhookEvent = (function() {

        /**
         * Properties of a WebhookEvent.
         * @memberof documentation
         * @interface IWebhookEvent
         * @property {string|null} [eventType] WebhookEvent eventType
         * @property {string|null} [deliveryId] WebhookEvent deliveryId
         * @property {string|null} [signature] WebhookEvent signature
         * @property {Uint8Array|null} [rawPayload] WebhookEvent rawPayload
         * @property {google.protobuf.ITimestamp|null} [receivedAt] WebhookEvent receivedAt
         */

        /**
         * Constructs a new WebhookEvent.
         * @memberof documentation
         * @classdesc Represents a WebhookEvent.
         * @implements IWebhookEvent
         * @constructor
         * @param {documentation.IWebhookEvent=} [properties] Properties to set
         */
        function WebhookEvent(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * WebhookEvent eventType.
         * @member {string} eventType
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.eventType = "";

        /**
         * WebhookEvent deliveryId.
         * @member {string} deliveryId
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.deliveryId = "";

        /**
         * WebhookEvent signature.
         * @member {string} signature
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.signature = "";

        /**
         * WebhookEvent rawPayload.
         * @member {Uint8Array} rawPayload
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.rawPayload = $util.newBuffer([]);

        /**
         * WebhookEvent receivedAt.
         * @member {google.protobuf.ITimestamp|null|undefined} receivedAt
         * @memberof documentation.WebhookEvent
         * @instance
         */
        WebhookEvent.prototype.receivedAt = null;

        /**
         * Creates a new WebhookEvent instance using the specified properties.
         * @function create
         * @memberof documentation.WebhookEvent
         * @static
         * @param {documentation.IWebhookEvent=} [properties] Properties to set
         * @returns {documentation.WebhookEvent} WebhookEvent instance
         */
        WebhookEvent.create = function create(properties) {
            return new WebhookEvent(properties);
        };

        /**
         * Encodes the specified WebhookEvent message. Does not implicitly {@link documentation.WebhookEvent.verify|verify} messages.
         * @function encode
         * @memberof documentation.WebhookEvent
         * @static
         * @param {documentation.IWebhookEvent} message WebhookEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WebhookEvent.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.eventType != null && Object.hasOwnProperty.call(message, "eventType"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.eventType);
            if (message.deliveryId != null && Object.hasOwnProperty.call(message, "deliveryId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.deliveryId);
            if (message.signature != null && Object.hasOwnProperty.call(message, "signature"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.signature);
            if (message.rawPayload != null && Object.hasOwnProperty.call(message, "rawPayload"))
                writer.uint32(/* id 4, wireType 2 =*/34).bytes(message.rawPayload);
            if (message.receivedAt != null && Object.hasOwnProperty.call(message, "receivedAt"))
                $root.google.protobuf.Timestamp.encode(message.receivedAt, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified WebhookEvent message, length delimited. Does not implicitly {@link documentation.WebhookEvent.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.WebhookEvent
         * @static
         * @param {documentation.IWebhookEvent} message WebhookEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        WebhookEvent.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a WebhookEvent message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.WebhookEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.WebhookEvent} WebhookEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WebhookEvent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.WebhookEvent();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.eventType = reader.string();
                        break;
                    }
                case 2: {
                        message.deliveryId = reader.string();
                        break;
                    }
                case 3: {
                        message.signature = reader.string();
                        break;
                    }
                case 4: {
                        message.rawPayload = reader.bytes();
                        break;
                    }
                case 5: {
                        message.receivedAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a WebhookEvent message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.WebhookEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.WebhookEvent} WebhookEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        WebhookEvent.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a WebhookEvent message.
         * @function verify
         * @memberof documentation.WebhookEvent
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        WebhookEvent.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.eventType != null && message.hasOwnProperty("eventType"))
                if (!$util.isString(message.eventType))
                    return "eventType: string expected";
            if (message.deliveryId != null && message.hasOwnProperty("deliveryId"))
                if (!$util.isString(message.deliveryId))
                    return "deliveryId: string expected";
            if (message.signature != null && message.hasOwnProperty("signature"))
                if (!$util.isString(message.signature))
                    return "signature: string expected";
            if (message.rawPayload != null && message.hasOwnProperty("rawPayload"))
                if (!(message.rawPayload && typeof message.rawPayload.length === "number" || $util.isString(message.rawPayload)))
                    return "rawPayload: buffer expected";
            if (message.receivedAt != null && message.hasOwnProperty("receivedAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.receivedAt, long + 1);
                if (error)
                    return "receivedAt." + error;
            }
            return null;
        };

        /**
         * Creates a WebhookEvent message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.WebhookEvent
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.WebhookEvent} WebhookEvent
         */
        WebhookEvent.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.WebhookEvent)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.WebhookEvent();
            if (object.eventType != null)
                message.eventType = String(object.eventType);
            if (object.deliveryId != null)
                message.deliveryId = String(object.deliveryId);
            if (object.signature != null)
                message.signature = String(object.signature);
            if (object.rawPayload != null)
                if (typeof object.rawPayload === "string")
                    $util.base64.decode(object.rawPayload, message.rawPayload = $util.newBuffer($util.base64.length(object.rawPayload)), 0);
                else if (object.rawPayload.length >= 0)
                    message.rawPayload = object.rawPayload;
            if (object.receivedAt != null) {
                if (typeof object.receivedAt !== "object")
                    throw TypeError(".documentation.WebhookEvent.receivedAt: object expected");
                message.receivedAt = $root.google.protobuf.Timestamp.fromObject(object.receivedAt, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a WebhookEvent message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.WebhookEvent
         * @static
         * @param {documentation.WebhookEvent} message WebhookEvent
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        WebhookEvent.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.eventType = "";
                object.deliveryId = "";
                object.signature = "";
                if (options.bytes === String)
                    object.rawPayload = "";
                else {
                    object.rawPayload = [];
                    if (options.bytes !== Array)
                        object.rawPayload = $util.newBuffer(object.rawPayload);
                }
                object.receivedAt = null;
            }
            if (message.eventType != null && message.hasOwnProperty("eventType"))
                object.eventType = message.eventType;
            if (message.deliveryId != null && message.hasOwnProperty("deliveryId"))
                object.deliveryId = message.deliveryId;
            if (message.signature != null && message.hasOwnProperty("signature"))
                object.signature = message.signature;
            if (message.rawPayload != null && message.hasOwnProperty("rawPayload"))
                object.rawPayload = options.bytes === String ? $util.base64.encode(message.rawPayload, 0, message.rawPayload.length) : options.bytes === Array ? Array.prototype.slice.call(message.rawPayload) : message.rawPayload;
            if (message.receivedAt != null && message.hasOwnProperty("receivedAt"))
                object.receivedAt = $root.google.protobuf.Timestamp.toObject(message.receivedAt, options);
            return object;
        };

        /**
         * Converts this WebhookEvent to JSON.
         * @function toJSON
         * @memberof documentation.WebhookEvent
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        WebhookEvent.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for WebhookEvent
         * @function getTypeUrl
         * @memberof documentation.WebhookEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        WebhookEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.WebhookEvent";
        };

        return WebhookEvent;
    })();

    documentation.PushEvent = (function() {

        /**
         * Properties of a PushEvent.
         * @memberof documentation
         * @interface IPushEvent
         * @property {string|null} [ref] PushEvent ref
         * @property {string|null} [before] PushEvent before
         * @property {string|null} [after] PushEvent after
         * @property {Array.<documentation.ICommit>|null} [commits] PushEvent commits
         * @property {documentation.IRepository|null} [repository] PushEvent repository
         * @property {documentation.IUser|null} [sender] PushEvent sender
         * @property {documentation.IInstallation|null} [installation] PushEvent installation
         */

        /**
         * Constructs a new PushEvent.
         * @memberof documentation
         * @classdesc Represents a PushEvent.
         * @implements IPushEvent
         * @constructor
         * @param {documentation.IPushEvent=} [properties] Properties to set
         */
        function PushEvent(properties) {
            this.commits = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * PushEvent ref.
         * @member {string} ref
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.ref = "";

        /**
         * PushEvent before.
         * @member {string} before
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.before = "";

        /**
         * PushEvent after.
         * @member {string} after
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.after = "";

        /**
         * PushEvent commits.
         * @member {Array.<documentation.ICommit>} commits
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.commits = $util.emptyArray;

        /**
         * PushEvent repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.repository = null;

        /**
         * PushEvent sender.
         * @member {documentation.IUser|null|undefined} sender
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.sender = null;

        /**
         * PushEvent installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.PushEvent
         * @instance
         */
        PushEvent.prototype.installation = null;

        /**
         * Creates a new PushEvent instance using the specified properties.
         * @function create
         * @memberof documentation.PushEvent
         * @static
         * @param {documentation.IPushEvent=} [properties] Properties to set
         * @returns {documentation.PushEvent} PushEvent instance
         */
        PushEvent.create = function create(properties) {
            return new PushEvent(properties);
        };

        /**
         * Encodes the specified PushEvent message. Does not implicitly {@link documentation.PushEvent.verify|verify} messages.
         * @function encode
         * @memberof documentation.PushEvent
         * @static
         * @param {documentation.IPushEvent} message PushEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PushEvent.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.ref != null && Object.hasOwnProperty.call(message, "ref"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.ref);
            if (message.before != null && Object.hasOwnProperty.call(message, "before"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.before);
            if (message.after != null && Object.hasOwnProperty.call(message, "after"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.after);
            if (message.commits != null && message.commits.length)
                for (var i = 0; i < message.commits.length; ++i)
                    $root.documentation.Commit.encode(message.commits[i], writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.sender != null && Object.hasOwnProperty.call(message, "sender"))
                $root.documentation.User.encode(message.sender, writer.uint32(/* id 6, wireType 2 =*/50).fork()).ldelim();
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 7, wireType 2 =*/58).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified PushEvent message, length delimited. Does not implicitly {@link documentation.PushEvent.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.PushEvent
         * @static
         * @param {documentation.IPushEvent} message PushEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PushEvent.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a PushEvent message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.PushEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.PushEvent} PushEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PushEvent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.PushEvent();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.ref = reader.string();
                        break;
                    }
                case 2: {
                        message.before = reader.string();
                        break;
                    }
                case 3: {
                        message.after = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.commits && message.commits.length))
                            message.commits = [];
                        message.commits.push($root.documentation.Commit.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 5: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.sender = $root.documentation.User.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 7: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a PushEvent message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.PushEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.PushEvent} PushEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PushEvent.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PushEvent message.
         * @function verify
         * @memberof documentation.PushEvent
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PushEvent.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.ref != null && message.hasOwnProperty("ref"))
                if (!$util.isString(message.ref))
                    return "ref: string expected";
            if (message.before != null && message.hasOwnProperty("before"))
                if (!$util.isString(message.before))
                    return "before: string expected";
            if (message.after != null && message.hasOwnProperty("after"))
                if (!$util.isString(message.after))
                    return "after: string expected";
            if (message.commits != null && message.hasOwnProperty("commits")) {
                if (!Array.isArray(message.commits))
                    return "commits: array expected";
                for (var i = 0; i < message.commits.length; ++i) {
                    var error = $root.documentation.Commit.verify(message.commits[i], long + 1);
                    if (error)
                        return "commits." + error;
                }
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository, long + 1);
                if (error)
                    return "repository." + error;
            }
            if (message.sender != null && message.hasOwnProperty("sender")) {
                var error = $root.documentation.User.verify(message.sender, long + 1);
                if (error)
                    return "sender." + error;
            }
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation, long + 1);
                if (error)
                    return "installation." + error;
            }
            return null;
        };

        /**
         * Creates a PushEvent message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.PushEvent
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.PushEvent} PushEvent
         */
        PushEvent.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.PushEvent)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.PushEvent();
            if (object.ref != null)
                message.ref = String(object.ref);
            if (object.before != null)
                message.before = String(object.before);
            if (object.after != null)
                message.after = String(object.after);
            if (object.commits) {
                if (!Array.isArray(object.commits))
                    throw TypeError(".documentation.PushEvent.commits: array expected");
                message.commits = [];
                for (var i = 0; i < object.commits.length; ++i) {
                    if (typeof object.commits[i] !== "object")
                        throw TypeError(".documentation.PushEvent.commits: object expected");
                    message.commits[i] = $root.documentation.Commit.fromObject(object.commits[i], long + 1);
                }
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.PushEvent.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository, long + 1);
            }
            if (object.sender != null) {
                if (typeof object.sender !== "object")
                    throw TypeError(".documentation.PushEvent.sender: object expected");
                message.sender = $root.documentation.User.fromObject(object.sender, long + 1);
            }
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.PushEvent.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a PushEvent message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.PushEvent
         * @static
         * @param {documentation.PushEvent} message PushEvent
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PushEvent.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.commits = [];
            if (options.defaults) {
                object.ref = "";
                object.before = "";
                object.after = "";
                object.repository = null;
                object.sender = null;
                object.installation = null;
            }
            if (message.ref != null && message.hasOwnProperty("ref"))
                object.ref = message.ref;
            if (message.before != null && message.hasOwnProperty("before"))
                object.before = message.before;
            if (message.after != null && message.hasOwnProperty("after"))
                object.after = message.after;
            if (message.commits && message.commits.length) {
                object.commits = [];
                for (var j = 0; j < message.commits.length; ++j)
                    object.commits[j] = $root.documentation.Commit.toObject(message.commits[j], options);
            }
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.sender != null && message.hasOwnProperty("sender"))
                object.sender = $root.documentation.User.toObject(message.sender, options);
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            return object;
        };

        /**
         * Converts this PushEvent to JSON.
         * @function toJSON
         * @memberof documentation.PushEvent
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PushEvent.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for PushEvent
         * @function getTypeUrl
         * @memberof documentation.PushEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        PushEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.PushEvent";
        };

        return PushEvent;
    })();

    documentation.InstallationEvent = (function() {

        /**
         * Properties of an InstallationEvent.
         * @memberof documentation
         * @interface IInstallationEvent
         * @property {documentation.InstallationEvent.Action|null} [action] InstallationEvent action
         * @property {Array.<documentation.IRepository>|null} [repositories] InstallationEvent repositories
         * @property {documentation.IInstallation|null} [installation] InstallationEvent installation
         * @property {documentation.IUser|null} [sender] InstallationEvent sender
         */

        /**
         * Constructs a new InstallationEvent.
         * @memberof documentation
         * @classdesc Represents an InstallationEvent.
         * @implements IInstallationEvent
         * @constructor
         * @param {documentation.IInstallationEvent=} [properties] Properties to set
         */
        function InstallationEvent(properties) {
            this.repositories = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * InstallationEvent action.
         * @member {documentation.InstallationEvent.Action} action
         * @memberof documentation.InstallationEvent
         * @instance
         */
        InstallationEvent.prototype.action = 0;

        /**
         * InstallationEvent repositories.
         * @member {Array.<documentation.IRepository>} repositories
         * @memberof documentation.InstallationEvent
         * @instance
         */
        InstallationEvent.prototype.repositories = $util.emptyArray;

        /**
         * InstallationEvent installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.InstallationEvent
         * @instance
         */
        InstallationEvent.prototype.installation = null;

        /**
         * InstallationEvent sender.
         * @member {documentation.IUser|null|undefined} sender
         * @memberof documentation.InstallationEvent
         * @instance
         */
        InstallationEvent.prototype.sender = null;

        /**
         * Creates a new InstallationEvent instance using the specified properties.
         * @function create
         * @memberof documentation.InstallationEvent
         * @static
         * @param {documentation.IInstallationEvent=} [properties] Properties to set
         * @returns {documentation.InstallationEvent} InstallationEvent instance
         */
        InstallationEvent.create = function create(properties) {
            return new InstallationEvent(properties);
        };

        /**
         * Encodes the specified InstallationEvent message. Does not implicitly {@link documentation.InstallationEvent.verify|verify} messages.
         * @function encode
         * @memberof documentation.InstallationEvent
         * @static
         * @param {documentation.IInstallationEvent} message InstallationEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InstallationEvent.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.action != null && Object.hasOwnProperty.call(message, "action"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.action);
            if (message.repositories != null && message.repositories.length)
                for (var i = 0; i < message.repositories.length; ++i)
                    $root.documentation.Repository.encode(message.repositories[i], writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.sender != null && Object.hasOwnProperty.call(message, "sender"))
                $root.documentation.User.encode(message.sender, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            return writer;
        };

        /**
         * Encodes the specified InstallationEvent message, length delimited. Does not implicitly {@link documentation.InstallationEvent.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.InstallationEvent
         * @static
         * @param {documentation.IInstallationEvent} message InstallationEvent message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        InstallationEvent.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes an InstallationEvent message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.InstallationEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.InstallationEvent} InstallationEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InstallationEvent.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.InstallationEvent();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.action = reader.int32();
                        break;
                    }
                case 2: {
                        if (!(message.repositories && message.repositories.length))
                            message.repositories = [];
                        message.repositories.push($root.documentation.Repository.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 3: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.sender = $root.documentation.User.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes an InstallationEvent message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.InstallationEvent
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.InstallationEvent} InstallationEvent
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        InstallationEvent.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an InstallationEvent message.
         * @function verify
         * @memberof documentation.InstallationEvent
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        InstallationEvent.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.action != null && message.hasOwnProperty("action"))
                switch (message.action) {
                default:
                    return "action: enum value expected";
                case 0:
                case 1:
                    break;
                }
            if (message.repositories != null && message.hasOwnProperty("repositories")) {
                if (!Array.isArray(message.repositories))
                    return "repositories: array expected";
                for (var i = 0; i < message.repositories.length; ++i) {
                    var error = $root.documentation.Repository.verify(message.repositories[i], long + 1);
                    if (error)
                        return "repositories." + error;
                }
            }
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation, long + 1);
                if (error)
                    return "installation." + error;
            }
            if (message.sender != null && message.hasOwnProperty("sender")) {
                var error = $root.documentation.User.verify(message.sender, long + 1);
                if (error)
                    return "sender." + error;
            }
            return null;
        };

        /**
         * Creates an InstallationEvent message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.InstallationEvent
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.InstallationEvent} InstallationEvent
         */
        InstallationEvent.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.InstallationEvent)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.InstallationEvent();
            switch (object.action) {
            default:
                if (typeof object.action === "number") {
                    message.action = object.action;
                    break;
                }
                break;
            case "CREATED":
            case 0:
                message.action = 0;
                break;
            case "DELETED":
            case 1:
                message.action = 1;
                break;
            }
            if (object.repositories) {
                if (!Array.isArray(object.repositories))
                    throw TypeError(".documentation.InstallationEvent.repositories: array expected");
                message.repositories = [];
                for (var i = 0; i < object.repositories.length; ++i) {
                    if (typeof object.repositories[i] !== "object")
                        throw TypeError(".documentation.InstallationEvent.repositories: object expected");
                    message.repositories[i] = $root.documentation.Repository.fromObject(object.repositories[i], long + 1);
                }
            }
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.InstallationEvent.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation, long + 1);
            }
            if (object.sender != null) {
                if (typeof object.sender !== "object")
                    throw TypeError(".documentation.InstallationEvent.sender: object expected");
                message.sender = $root.documentation.User.fromObject(object.sender, long + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from an InstallationEvent message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.InstallationEvent
         * @static
         * @param {documentation.InstallationEvent} message InstallationEvent
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        InstallationEvent.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.repositories = [];
            if (options.defaults) {
                object.action = options.enums === String ? "CREATED" : 0;
                object.installation = null;
                object.sender = null;
            }
            if (message.action != null && message.hasOwnProperty("action"))
                object.action = options.enums === String ? $root.documentation.InstallationEvent.Action[message.action] === undefined ? message.action : $root.documentation.InstallationEvent.Action[message.action] : message.action;
            if (message.repositories && message.repositories.length) {
                object.repositories = [];
                for (var j = 0; j < message.repositories.length; ++j)
                    object.repositories[j] = $root.documentation.Repository.toObject(message.repositories[j], options);
            }
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.sender != null && message.hasOwnProperty("sender"))
                object.sender = $root.documentation.User.toObject(message.sender, options);
            return object;
        };

        /**
         * Converts this InstallationEvent to JSON.
         * @function toJSON
         * @memberof documentation.InstallationEvent
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        InstallationEvent.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for InstallationEvent
         * @function getTypeUrl
         * @memberof documentation.InstallationEvent
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        InstallationEvent.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.InstallationEvent";
        };

        /**
         * Action enum.
         * @name documentation.InstallationEvent.Action
         * @enum {number}
         * @property {number} CREATED=0 CREATED value
         * @property {number} DELETED=1 DELETED value
         */
        InstallationEvent.Action = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "CREATED"] = 0;
            values[valuesById[1] = "DELETED"] = 1;
            return values;
        })();

        return InstallationEvent;
    })();

    documentation.FileToCommit = (function() {

        /**
         * Properties of a FileToCommit.
         * @memberof documentation
         * @interface IFileToCommit
         * @property {string|null} [path] FileToCommit path
         * @property {string|null} [content] FileToCommit content
         * @property {string|null} [encoding] FileToCommit encoding
         * @property {boolean|null} [createIfMissing] FileToCommit createIfMissing
         * @property {string|null} [sha] FileToCommit sha
         */

        /**
         * Constructs a new FileToCommit.
         * @memberof documentation
         * @classdesc Represents a FileToCommit.
         * @implements IFileToCommit
         * @constructor
         * @param {documentation.IFileToCommit=} [properties] Properties to set
         */
        function FileToCommit(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * FileToCommit path.
         * @member {string} path
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.path = "";

        /**
         * FileToCommit content.
         * @member {string} content
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.content = "";

        /**
         * FileToCommit encoding.
         * @member {string} encoding
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.encoding = "";

        /**
         * FileToCommit createIfMissing.
         * @member {boolean} createIfMissing
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.createIfMissing = false;

        /**
         * FileToCommit sha.
         * @member {string|null|undefined} sha
         * @memberof documentation.FileToCommit
         * @instance
         */
        FileToCommit.prototype.sha = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(FileToCommit.prototype, "_sha", {
            get: $util.oneOfGetter($oneOfFields = ["sha"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new FileToCommit instance using the specified properties.
         * @function create
         * @memberof documentation.FileToCommit
         * @static
         * @param {documentation.IFileToCommit=} [properties] Properties to set
         * @returns {documentation.FileToCommit} FileToCommit instance
         */
        FileToCommit.create = function create(properties) {
            return new FileToCommit(properties);
        };

        /**
         * Encodes the specified FileToCommit message. Does not implicitly {@link documentation.FileToCommit.verify|verify} messages.
         * @function encode
         * @memberof documentation.FileToCommit
         * @static
         * @param {documentation.IFileToCommit} message FileToCommit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileToCommit.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.path != null && Object.hasOwnProperty.call(message, "path"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.path);
            if (message.content != null && Object.hasOwnProperty.call(message, "content"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.content);
            if (message.encoding != null && Object.hasOwnProperty.call(message, "encoding"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.encoding);
            if (message.createIfMissing != null && Object.hasOwnProperty.call(message, "createIfMissing"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.createIfMissing);
            if (message.sha != null && Object.hasOwnProperty.call(message, "sha"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.sha);
            return writer;
        };

        /**
         * Encodes the specified FileToCommit message, length delimited. Does not implicitly {@link documentation.FileToCommit.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.FileToCommit
         * @static
         * @param {documentation.IFileToCommit} message FileToCommit message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FileToCommit.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a FileToCommit message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.FileToCommit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.FileToCommit} FileToCommit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileToCommit.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.FileToCommit();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.path = reader.string();
                        break;
                    }
                case 2: {
                        message.content = reader.string();
                        break;
                    }
                case 3: {
                        message.encoding = reader.string();
                        break;
                    }
                case 4: {
                        message.createIfMissing = reader.bool();
                        break;
                    }
                case 5: {
                        message.sha = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a FileToCommit message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.FileToCommit
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.FileToCommit} FileToCommit
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FileToCommit.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FileToCommit message.
         * @function verify
         * @memberof documentation.FileToCommit
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FileToCommit.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.path != null && message.hasOwnProperty("path"))
                if (!$util.isString(message.path))
                    return "path: string expected";
            if (message.content != null && message.hasOwnProperty("content"))
                if (!$util.isString(message.content))
                    return "content: string expected";
            if (message.encoding != null && message.hasOwnProperty("encoding"))
                if (!$util.isString(message.encoding))
                    return "encoding: string expected";
            if (message.createIfMissing != null && message.hasOwnProperty("createIfMissing"))
                if (typeof message.createIfMissing !== "boolean")
                    return "createIfMissing: boolean expected";
            if (message.sha != null && message.hasOwnProperty("sha")) {
                properties._sha = 1;
                if (!$util.isString(message.sha))
                    return "sha: string expected";
            }
            return null;
        };

        /**
         * Creates a FileToCommit message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.FileToCommit
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.FileToCommit} FileToCommit
         */
        FileToCommit.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.FileToCommit)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.FileToCommit();
            if (object.path != null)
                message.path = String(object.path);
            if (object.content != null)
                message.content = String(object.content);
            if (object.encoding != null)
                message.encoding = String(object.encoding);
            if (object.createIfMissing != null)
                message.createIfMissing = Boolean(object.createIfMissing);
            if (object.sha != null)
                message.sha = String(object.sha);
            return message;
        };

        /**
         * Creates a plain object from a FileToCommit message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.FileToCommit
         * @static
         * @param {documentation.FileToCommit} message FileToCommit
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FileToCommit.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.path = "";
                object.content = "";
                object.encoding = "";
                object.createIfMissing = false;
            }
            if (message.path != null && message.hasOwnProperty("path"))
                object.path = message.path;
            if (message.content != null && message.hasOwnProperty("content"))
                object.content = message.content;
            if (message.encoding != null && message.hasOwnProperty("encoding"))
                object.encoding = message.encoding;
            if (message.createIfMissing != null && message.hasOwnProperty("createIfMissing"))
                object.createIfMissing = message.createIfMissing;
            if (message.sha != null && message.hasOwnProperty("sha")) {
                object.sha = message.sha;
                if (options.oneofs)
                    object._sha = "sha";
            }
            return object;
        };

        /**
         * Converts this FileToCommit to JSON.
         * @function toJSON
         * @memberof documentation.FileToCommit
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FileToCommit.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for FileToCommit
         * @function getTypeUrl
         * @memberof documentation.FileToCommit
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        FileToCommit.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.FileToCommit";
        };

        return FileToCommit;
    })();

    documentation.CommitStrategy = (function() {

        /**
         * Properties of a CommitStrategy.
         * @memberof documentation
         * @interface ICommitStrategy
         * @property {documentation.CommitStrategy.Mode|null} [mode] CommitStrategy mode
         * @property {string|null} [prTitle] CommitStrategy prTitle
         * @property {string|null} [prBody] CommitStrategy prBody
         * @property {Array.<string>|null} [prLabels] CommitStrategy prLabels
         * @property {string|null} [baseBranch] CommitStrategy baseBranch
         * @property {string|null} [headBranch] CommitStrategy headBranch
         */

        /**
         * Constructs a new CommitStrategy.
         * @memberof documentation
         * @classdesc Represents a CommitStrategy.
         * @implements ICommitStrategy
         * @constructor
         * @param {documentation.ICommitStrategy=} [properties] Properties to set
         */
        function CommitStrategy(properties) {
            this.prLabels = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CommitStrategy mode.
         * @member {documentation.CommitStrategy.Mode} mode
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.mode = 0;

        /**
         * CommitStrategy prTitle.
         * @member {string|null|undefined} prTitle
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.prTitle = null;

        /**
         * CommitStrategy prBody.
         * @member {string|null|undefined} prBody
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.prBody = null;

        /**
         * CommitStrategy prLabels.
         * @member {Array.<string>} prLabels
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.prLabels = $util.emptyArray;

        /**
         * CommitStrategy baseBranch.
         * @member {string|null|undefined} baseBranch
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.baseBranch = null;

        /**
         * CommitStrategy headBranch.
         * @member {string|null|undefined} headBranch
         * @memberof documentation.CommitStrategy
         * @instance
         */
        CommitStrategy.prototype.headBranch = null;

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(CommitStrategy.prototype, "_prTitle", {
            get: $util.oneOfGetter($oneOfFields = ["prTitle"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(CommitStrategy.prototype, "_prBody", {
            get: $util.oneOfGetter($oneOfFields = ["prBody"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(CommitStrategy.prototype, "_baseBranch", {
            get: $util.oneOfGetter($oneOfFields = ["baseBranch"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        Object.defineProperty(CommitStrategy.prototype, "_headBranch", {
            get: $util.oneOfGetter($oneOfFields = ["headBranch"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new CommitStrategy instance using the specified properties.
         * @function create
         * @memberof documentation.CommitStrategy
         * @static
         * @param {documentation.ICommitStrategy=} [properties] Properties to set
         * @returns {documentation.CommitStrategy} CommitStrategy instance
         */
        CommitStrategy.create = function create(properties) {
            return new CommitStrategy(properties);
        };

        /**
         * Encodes the specified CommitStrategy message. Does not implicitly {@link documentation.CommitStrategy.verify|verify} messages.
         * @function encode
         * @memberof documentation.CommitStrategy
         * @static
         * @param {documentation.ICommitStrategy} message CommitStrategy message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommitStrategy.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.mode != null && Object.hasOwnProperty.call(message, "mode"))
                writer.uint32(/* id 1, wireType 0 =*/8).int32(message.mode);
            if (message.prTitle != null && Object.hasOwnProperty.call(message, "prTitle"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.prTitle);
            if (message.prBody != null && Object.hasOwnProperty.call(message, "prBody"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.prBody);
            if (message.prLabels != null && message.prLabels.length)
                for (var i = 0; i < message.prLabels.length; ++i)
                    writer.uint32(/* id 4, wireType 2 =*/34).string(message.prLabels[i]);
            if (message.baseBranch != null && Object.hasOwnProperty.call(message, "baseBranch"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.baseBranch);
            if (message.headBranch != null && Object.hasOwnProperty.call(message, "headBranch"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.headBranch);
            return writer;
        };

        /**
         * Encodes the specified CommitStrategy message, length delimited. Does not implicitly {@link documentation.CommitStrategy.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CommitStrategy
         * @static
         * @param {documentation.ICommitStrategy} message CommitStrategy message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommitStrategy.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CommitStrategy message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CommitStrategy
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CommitStrategy} CommitStrategy
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommitStrategy.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CommitStrategy();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.mode = reader.int32();
                        break;
                    }
                case 2: {
                        message.prTitle = reader.string();
                        break;
                    }
                case 3: {
                        message.prBody = reader.string();
                        break;
                    }
                case 4: {
                        if (!(message.prLabels && message.prLabels.length))
                            message.prLabels = [];
                        message.prLabels.push(reader.string());
                        break;
                    }
                case 5: {
                        message.baseBranch = reader.string();
                        break;
                    }
                case 6: {
                        message.headBranch = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CommitStrategy message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CommitStrategy
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CommitStrategy} CommitStrategy
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommitStrategy.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CommitStrategy message.
         * @function verify
         * @memberof documentation.CommitStrategy
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CommitStrategy.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.mode != null && message.hasOwnProperty("mode"))
                switch (message.mode) {
                default:
                    return "mode: enum value expected";
                case 0:
                case 1:
                    break;
                }
            if (message.prTitle != null && message.hasOwnProperty("prTitle")) {
                properties._prTitle = 1;
                if (!$util.isString(message.prTitle))
                    return "prTitle: string expected";
            }
            if (message.prBody != null && message.hasOwnProperty("prBody")) {
                properties._prBody = 1;
                if (!$util.isString(message.prBody))
                    return "prBody: string expected";
            }
            if (message.prLabels != null && message.hasOwnProperty("prLabels")) {
                if (!Array.isArray(message.prLabels))
                    return "prLabels: array expected";
                for (var i = 0; i < message.prLabels.length; ++i)
                    if (!$util.isString(message.prLabels[i]))
                        return "prLabels: string[] expected";
            }
            if (message.baseBranch != null && message.hasOwnProperty("baseBranch")) {
                properties._baseBranch = 1;
                if (!$util.isString(message.baseBranch))
                    return "baseBranch: string expected";
            }
            if (message.headBranch != null && message.hasOwnProperty("headBranch")) {
                properties._headBranch = 1;
                if (!$util.isString(message.headBranch))
                    return "headBranch: string expected";
            }
            return null;
        };

        /**
         * Creates a CommitStrategy message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CommitStrategy
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CommitStrategy} CommitStrategy
         */
        CommitStrategy.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.CommitStrategy)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.CommitStrategy();
            switch (object.mode) {
            default:
                if (typeof object.mode === "number") {
                    message.mode = object.mode;
                    break;
                }
                break;
            case "DIRECT_PUSH":
            case 0:
                message.mode = 0;
                break;
            case "CREATE_PR":
            case 1:
                message.mode = 1;
                break;
            }
            if (object.prTitle != null)
                message.prTitle = String(object.prTitle);
            if (object.prBody != null)
                message.prBody = String(object.prBody);
            if (object.prLabels) {
                if (!Array.isArray(object.prLabels))
                    throw TypeError(".documentation.CommitStrategy.prLabels: array expected");
                message.prLabels = [];
                for (var i = 0; i < object.prLabels.length; ++i)
                    message.prLabels[i] = String(object.prLabels[i]);
            }
            if (object.baseBranch != null)
                message.baseBranch = String(object.baseBranch);
            if (object.headBranch != null)
                message.headBranch = String(object.headBranch);
            return message;
        };

        /**
         * Creates a plain object from a CommitStrategy message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CommitStrategy
         * @static
         * @param {documentation.CommitStrategy} message CommitStrategy
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CommitStrategy.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.prLabels = [];
            if (options.defaults)
                object.mode = options.enums === String ? "DIRECT_PUSH" : 0;
            if (message.mode != null && message.hasOwnProperty("mode"))
                object.mode = options.enums === String ? $root.documentation.CommitStrategy.Mode[message.mode] === undefined ? message.mode : $root.documentation.CommitStrategy.Mode[message.mode] : message.mode;
            if (message.prTitle != null && message.hasOwnProperty("prTitle")) {
                object.prTitle = message.prTitle;
                if (options.oneofs)
                    object._prTitle = "prTitle";
            }
            if (message.prBody != null && message.hasOwnProperty("prBody")) {
                object.prBody = message.prBody;
                if (options.oneofs)
                    object._prBody = "prBody";
            }
            if (message.prLabels && message.prLabels.length) {
                object.prLabels = [];
                for (var j = 0; j < message.prLabels.length; ++j)
                    object.prLabels[j] = message.prLabels[j];
            }
            if (message.baseBranch != null && message.hasOwnProperty("baseBranch")) {
                object.baseBranch = message.baseBranch;
                if (options.oneofs)
                    object._baseBranch = "baseBranch";
            }
            if (message.headBranch != null && message.hasOwnProperty("headBranch")) {
                object.headBranch = message.headBranch;
                if (options.oneofs)
                    object._headBranch = "headBranch";
            }
            return object;
        };

        /**
         * Converts this CommitStrategy to JSON.
         * @function toJSON
         * @memberof documentation.CommitStrategy
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CommitStrategy.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CommitStrategy
         * @function getTypeUrl
         * @memberof documentation.CommitStrategy
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CommitStrategy.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CommitStrategy";
        };

        /**
         * Mode enum.
         * @name documentation.CommitStrategy.Mode
         * @enum {number}
         * @property {number} DIRECT_PUSH=0 DIRECT_PUSH value
         * @property {number} CREATE_PR=1 CREATE_PR value
         */
        CommitStrategy.Mode = (function() {
            var valuesById = {}, values = Object.create(valuesById);
            values[valuesById[0] = "DIRECT_PUSH"] = 0;
            values[valuesById[1] = "CREATE_PR"] = 1;
            return values;
        })();

        return CommitStrategy;
    })();

    documentation.DocumentationCommitRequest = (function() {

        /**
         * Properties of a DocumentationCommitRequest.
         * @memberof documentation
         * @interface IDocumentationCommitRequest
         * @property {string|null} [taskId] DocumentationCommitRequest taskId
         * @property {string|null} [correlationId] DocumentationCommitRequest correlationId
         * @property {documentation.IInstallation|null} [installation] DocumentationCommitRequest installation
         * @property {documentation.IRepository|null} [repository] DocumentationCommitRequest repository
         * @property {documentation.ICommitStrategy|null} [strategy] DocumentationCommitRequest strategy
         * @property {string|null} [commitMessage] DocumentationCommitRequest commitMessage
         * @property {string|null} [idempotencyKey] DocumentationCommitRequest idempotencyKey
         * @property {Array.<documentation.IFileToCommit>|null} [files] DocumentationCommitRequest files
         * @property {Object.<string,string>|null} [labels] DocumentationCommitRequest labels
         */

        /**
         * Constructs a new DocumentationCommitRequest.
         * @memberof documentation
         * @classdesc Represents a DocumentationCommitRequest.
         * @implements IDocumentationCommitRequest
         * @constructor
         * @param {documentation.IDocumentationCommitRequest=} [properties] Properties to set
         */
        function DocumentationCommitRequest(properties) {
            this.files = [];
            this.labels = {};
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * DocumentationCommitRequest taskId.
         * @member {string} taskId
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.taskId = "";

        /**
         * DocumentationCommitRequest correlationId.
         * @member {string} correlationId
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.correlationId = "";

        /**
         * DocumentationCommitRequest installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.installation = null;

        /**
         * DocumentationCommitRequest repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.repository = null;

        /**
         * DocumentationCommitRequest strategy.
         * @member {documentation.ICommitStrategy|null|undefined} strategy
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.strategy = null;

        /**
         * DocumentationCommitRequest commitMessage.
         * @member {string} commitMessage
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.commitMessage = "";

        /**
         * DocumentationCommitRequest idempotencyKey.
         * @member {string} idempotencyKey
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.idempotencyKey = "";

        /**
         * DocumentationCommitRequest files.
         * @member {Array.<documentation.IFileToCommit>} files
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.files = $util.emptyArray;

        /**
         * DocumentationCommitRequest labels.
         * @member {Object.<string,string>} labels
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         */
        DocumentationCommitRequest.prototype.labels = $util.emptyObject;

        /**
         * Creates a new DocumentationCommitRequest instance using the specified properties.
         * @function create
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {documentation.IDocumentationCommitRequest=} [properties] Properties to set
         * @returns {documentation.DocumentationCommitRequest} DocumentationCommitRequest instance
         */
        DocumentationCommitRequest.create = function create(properties) {
            return new DocumentationCommitRequest(properties);
        };

        /**
         * Encodes the specified DocumentationCommitRequest message. Does not implicitly {@link documentation.DocumentationCommitRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {documentation.IDocumentationCommitRequest} message DocumentationCommitRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DocumentationCommitRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            if (message.correlationId != null && Object.hasOwnProperty.call(message, "correlationId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.correlationId);
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.strategy != null && Object.hasOwnProperty.call(message, "strategy"))
                $root.documentation.CommitStrategy.encode(message.strategy, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.commitMessage != null && Object.hasOwnProperty.call(message, "commitMessage"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.commitMessage);
            if (message.idempotencyKey != null && Object.hasOwnProperty.call(message, "idempotencyKey"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.idempotencyKey);
            if (message.files != null && message.files.length)
                for (var i = 0; i < message.files.length; ++i)
                    $root.documentation.FileToCommit.encode(message.files[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.labels != null && Object.hasOwnProperty.call(message, "labels"))
                for (var keys = Object.keys(message.labels), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 9, wireType 2 =*/74).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.labels[keys[i]]).ldelim();
            return writer;
        };

        /**
         * Encodes the specified DocumentationCommitRequest message, length delimited. Does not implicitly {@link documentation.DocumentationCommitRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {documentation.IDocumentationCommitRequest} message DocumentationCommitRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        DocumentationCommitRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a DocumentationCommitRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.DocumentationCommitRequest} DocumentationCommitRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DocumentationCommitRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.DocumentationCommitRequest(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                case 2: {
                        message.correlationId = reader.string();
                        break;
                    }
                case 3: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.strategy = $root.documentation.CommitStrategy.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.commitMessage = reader.string();
                        break;
                    }
                case 7: {
                        message.idempotencyKey = reader.string();
                        break;
                    }
                case 8: {
                        if (!(message.files && message.files.length))
                            message.files = [];
                        message.files.push($root.documentation.FileToCommit.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 9: {
                        if (message.labels === $util.emptyObject)
                            message.labels = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.labels, key);
                        message.labels[key] = value;
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a DocumentationCommitRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.DocumentationCommitRequest} DocumentationCommitRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        DocumentationCommitRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a DocumentationCommitRequest message.
         * @function verify
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        DocumentationCommitRequest.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            if (message.correlationId != null && message.hasOwnProperty("correlationId"))
                if (!$util.isString(message.correlationId))
                    return "correlationId: string expected";
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation, long + 1);
                if (error)
                    return "installation." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository, long + 1);
                if (error)
                    return "repository." + error;
            }
            if (message.strategy != null && message.hasOwnProperty("strategy")) {
                var error = $root.documentation.CommitStrategy.verify(message.strategy, long + 1);
                if (error)
                    return "strategy." + error;
            }
            if (message.commitMessage != null && message.hasOwnProperty("commitMessage"))
                if (!$util.isString(message.commitMessage))
                    return "commitMessage: string expected";
            if (message.idempotencyKey != null && message.hasOwnProperty("idempotencyKey"))
                if (!$util.isString(message.idempotencyKey))
                    return "idempotencyKey: string expected";
            if (message.files != null && message.hasOwnProperty("files")) {
                if (!Array.isArray(message.files))
                    return "files: array expected";
                for (var i = 0; i < message.files.length; ++i) {
                    var error = $root.documentation.FileToCommit.verify(message.files[i], long + 1);
                    if (error)
                        return "files." + error;
                }
            }
            if (message.labels != null && message.hasOwnProperty("labels")) {
                if (!$util.isObject(message.labels))
                    return "labels: object expected";
                var key = Object.keys(message.labels);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.labels[key[i]]))
                        return "labels: string{k:string} expected";
            }
            return null;
        };

        /**
         * Creates a DocumentationCommitRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.DocumentationCommitRequest} DocumentationCommitRequest
         */
        DocumentationCommitRequest.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.DocumentationCommitRequest)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.DocumentationCommitRequest();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            if (object.correlationId != null)
                message.correlationId = String(object.correlationId);
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.DocumentationCommitRequest.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation, long + 1);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.DocumentationCommitRequest.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository, long + 1);
            }
            if (object.strategy != null) {
                if (typeof object.strategy !== "object")
                    throw TypeError(".documentation.DocumentationCommitRequest.strategy: object expected");
                message.strategy = $root.documentation.CommitStrategy.fromObject(object.strategy, long + 1);
            }
            if (object.commitMessage != null)
                message.commitMessage = String(object.commitMessage);
            if (object.idempotencyKey != null)
                message.idempotencyKey = String(object.idempotencyKey);
            if (object.files) {
                if (!Array.isArray(object.files))
                    throw TypeError(".documentation.DocumentationCommitRequest.files: array expected");
                message.files = [];
                for (var i = 0; i < object.files.length; ++i) {
                    if (typeof object.files[i] !== "object")
                        throw TypeError(".documentation.DocumentationCommitRequest.files: object expected");
                    message.files[i] = $root.documentation.FileToCommit.fromObject(object.files[i], long + 1);
                }
            }
            if (object.labels) {
                if (typeof object.labels !== "object")
                    throw TypeError(".documentation.DocumentationCommitRequest.labels: object expected");
                message.labels = {};
                for (var keys = Object.keys(object.labels), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.labels, keys[i]);
                    message.labels[keys[i]] = String(object.labels[keys[i]]);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from a DocumentationCommitRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {documentation.DocumentationCommitRequest} message DocumentationCommitRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        DocumentationCommitRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults)
                object.files = [];
            if (options.objects || options.defaults)
                object.labels = {};
            if (options.defaults) {
                object.taskId = "";
                object.correlationId = "";
                object.installation = null;
                object.repository = null;
                object.strategy = null;
                object.commitMessage = "";
                object.idempotencyKey = "";
            }
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            if (message.correlationId != null && message.hasOwnProperty("correlationId"))
                object.correlationId = message.correlationId;
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.strategy != null && message.hasOwnProperty("strategy"))
                object.strategy = $root.documentation.CommitStrategy.toObject(message.strategy, options);
            if (message.commitMessage != null && message.hasOwnProperty("commitMessage"))
                object.commitMessage = message.commitMessage;
            if (message.idempotencyKey != null && message.hasOwnProperty("idempotencyKey"))
                object.idempotencyKey = message.idempotencyKey;
            if (message.files && message.files.length) {
                object.files = [];
                for (var j = 0; j < message.files.length; ++j)
                    object.files[j] = $root.documentation.FileToCommit.toObject(message.files[j], options);
            }
            var keys2;
            if (message.labels && (keys2 = Object.keys(message.labels)).length) {
                object.labels = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.labels, keys2[j]);
                    object.labels[keys2[j]] = message.labels[keys2[j]];
                }
            }
            return object;
        };

        /**
         * Converts this DocumentationCommitRequest to JSON.
         * @function toJSON
         * @memberof documentation.DocumentationCommitRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        DocumentationCommitRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for DocumentationCommitRequest
         * @function getTypeUrl
         * @memberof documentation.DocumentationCommitRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        DocumentationCommitRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.DocumentationCommitRequest";
        };

        return DocumentationCommitRequest;
    })();

    documentation.CodeCommitRequest = (function() {

        /**
         * Properties of a CodeCommitRequest.
         * @memberof documentation
         * @interface ICodeCommitRequest
         * @property {string|null} [taskId] CodeCommitRequest taskId
         * @property {string|null} [correlationId] CodeCommitRequest correlationId
         * @property {documentation.IInstallation|null} [installation] CodeCommitRequest installation
         * @property {documentation.IRepository|null} [repository] CodeCommitRequest repository
         * @property {documentation.ICommitStrategy|null} [strategy] CodeCommitRequest strategy
         * @property {string|null} [commitMessage] CodeCommitRequest commitMessage
         * @property {string|null} [idempotencyKey] CodeCommitRequest idempotencyKey
         * @property {Array.<documentation.IFileToCommit>|null} [files] CodeCommitRequest files
         * @property {Object.<string,string>|null} [labels] CodeCommitRequest labels
         * @property {Array.<string>|null} [modifiedNodeUris] CodeCommitRequest modifiedNodeUris
         */

        /**
         * Constructs a new CodeCommitRequest.
         * @memberof documentation
         * @classdesc Represents a CodeCommitRequest.
         * @implements ICodeCommitRequest
         * @constructor
         * @param {documentation.ICodeCommitRequest=} [properties] Properties to set
         */
        function CodeCommitRequest(properties) {
            this.files = [];
            this.labels = {};
            this.modifiedNodeUris = [];
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CodeCommitRequest taskId.
         * @member {string} taskId
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.taskId = "";

        /**
         * CodeCommitRequest correlationId.
         * @member {string} correlationId
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.correlationId = "";

        /**
         * CodeCommitRequest installation.
         * @member {documentation.IInstallation|null|undefined} installation
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.installation = null;

        /**
         * CodeCommitRequest repository.
         * @member {documentation.IRepository|null|undefined} repository
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.repository = null;

        /**
         * CodeCommitRequest strategy.
         * @member {documentation.ICommitStrategy|null|undefined} strategy
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.strategy = null;

        /**
         * CodeCommitRequest commitMessage.
         * @member {string} commitMessage
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.commitMessage = "";

        /**
         * CodeCommitRequest idempotencyKey.
         * @member {string} idempotencyKey
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.idempotencyKey = "";

        /**
         * CodeCommitRequest files.
         * @member {Array.<documentation.IFileToCommit>} files
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.files = $util.emptyArray;

        /**
         * CodeCommitRequest labels.
         * @member {Object.<string,string>} labels
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.labels = $util.emptyObject;

        /**
         * CodeCommitRequest modifiedNodeUris.
         * @member {Array.<string>} modifiedNodeUris
         * @memberof documentation.CodeCommitRequest
         * @instance
         */
        CodeCommitRequest.prototype.modifiedNodeUris = $util.emptyArray;

        /**
         * Creates a new CodeCommitRequest instance using the specified properties.
         * @function create
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {documentation.ICodeCommitRequest=} [properties] Properties to set
         * @returns {documentation.CodeCommitRequest} CodeCommitRequest instance
         */
        CodeCommitRequest.create = function create(properties) {
            return new CodeCommitRequest(properties);
        };

        /**
         * Encodes the specified CodeCommitRequest message. Does not implicitly {@link documentation.CodeCommitRequest.verify|verify} messages.
         * @function encode
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {documentation.ICodeCommitRequest} message CodeCommitRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodeCommitRequest.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.taskId != null && Object.hasOwnProperty.call(message, "taskId"))
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.taskId);
            if (message.correlationId != null && Object.hasOwnProperty.call(message, "correlationId"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.correlationId);
            if (message.installation != null && Object.hasOwnProperty.call(message, "installation"))
                $root.documentation.Installation.encode(message.installation, writer.uint32(/* id 3, wireType 2 =*/26).fork()).ldelim();
            if (message.repository != null && Object.hasOwnProperty.call(message, "repository"))
                $root.documentation.Repository.encode(message.repository, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.strategy != null && Object.hasOwnProperty.call(message, "strategy"))
                $root.documentation.CommitStrategy.encode(message.strategy, writer.uint32(/* id 5, wireType 2 =*/42).fork()).ldelim();
            if (message.commitMessage != null && Object.hasOwnProperty.call(message, "commitMessage"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.commitMessage);
            if (message.idempotencyKey != null && Object.hasOwnProperty.call(message, "idempotencyKey"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.idempotencyKey);
            if (message.files != null && message.files.length)
                for (var i = 0; i < message.files.length; ++i)
                    $root.documentation.FileToCommit.encode(message.files[i], writer.uint32(/* id 8, wireType 2 =*/66).fork()).ldelim();
            if (message.labels != null && Object.hasOwnProperty.call(message, "labels"))
                for (var keys = Object.keys(message.labels), i = 0; i < keys.length; ++i)
                    writer.uint32(/* id 9, wireType 2 =*/74).fork().uint32(/* id 1, wireType 2 =*/10).string(keys[i]).uint32(/* id 2, wireType 2 =*/18).string(message.labels[keys[i]]).ldelim();
            if (message.modifiedNodeUris != null && message.modifiedNodeUris.length)
                for (var i = 0; i < message.modifiedNodeUris.length; ++i)
                    writer.uint32(/* id 10, wireType 2 =*/82).string(message.modifiedNodeUris[i]);
            return writer;
        };

        /**
         * Encodes the specified CodeCommitRequest message, length delimited. Does not implicitly {@link documentation.CodeCommitRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {documentation.ICodeCommitRequest} message CodeCommitRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CodeCommitRequest.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CodeCommitRequest message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CodeCommitRequest} CodeCommitRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodeCommitRequest.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CodeCommitRequest(), key, value;
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.taskId = reader.string();
                        break;
                    }
                case 2: {
                        message.correlationId = reader.string();
                        break;
                    }
                case 3: {
                        message.installation = $root.documentation.Installation.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 4: {
                        message.repository = $root.documentation.Repository.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.strategy = $root.documentation.CommitStrategy.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 6: {
                        message.commitMessage = reader.string();
                        break;
                    }
                case 7: {
                        message.idempotencyKey = reader.string();
                        break;
                    }
                case 8: {
                        if (!(message.files && message.files.length))
                            message.files = [];
                        message.files.push($root.documentation.FileToCommit.decode(reader, reader.uint32(), undefined, long + 1));
                        break;
                    }
                case 9: {
                        if (message.labels === $util.emptyObject)
                            message.labels = {};
                        var end2 = reader.uint32() + reader.pos;
                        key = "";
                        value = "";
                        while (reader.pos < end2) {
                            var tag2 = reader.uint32();
                            switch (tag2 >>> 3) {
                            case 1:
                                key = reader.string();
                                break;
                            case 2:
                                value = reader.string();
                                break;
                            default:
                                reader.skipType(tag2 & 7, long);
                                break;
                            }
                        }
                        if (key === "__proto__")
                            $util.makeProp(message.labels, key);
                        message.labels[key] = value;
                        break;
                    }
                case 10: {
                        if (!(message.modifiedNodeUris && message.modifiedNodeUris.length))
                            message.modifiedNodeUris = [];
                        message.modifiedNodeUris.push(reader.string());
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CodeCommitRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CodeCommitRequest} CodeCommitRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CodeCommitRequest.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CodeCommitRequest message.
         * @function verify
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CodeCommitRequest.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                if (!$util.isString(message.taskId))
                    return "taskId: string expected";
            if (message.correlationId != null && message.hasOwnProperty("correlationId"))
                if (!$util.isString(message.correlationId))
                    return "correlationId: string expected";
            if (message.installation != null && message.hasOwnProperty("installation")) {
                var error = $root.documentation.Installation.verify(message.installation, long + 1);
                if (error)
                    return "installation." + error;
            }
            if (message.repository != null && message.hasOwnProperty("repository")) {
                var error = $root.documentation.Repository.verify(message.repository, long + 1);
                if (error)
                    return "repository." + error;
            }
            if (message.strategy != null && message.hasOwnProperty("strategy")) {
                var error = $root.documentation.CommitStrategy.verify(message.strategy, long + 1);
                if (error)
                    return "strategy." + error;
            }
            if (message.commitMessage != null && message.hasOwnProperty("commitMessage"))
                if (!$util.isString(message.commitMessage))
                    return "commitMessage: string expected";
            if (message.idempotencyKey != null && message.hasOwnProperty("idempotencyKey"))
                if (!$util.isString(message.idempotencyKey))
                    return "idempotencyKey: string expected";
            if (message.files != null && message.hasOwnProperty("files")) {
                if (!Array.isArray(message.files))
                    return "files: array expected";
                for (var i = 0; i < message.files.length; ++i) {
                    var error = $root.documentation.FileToCommit.verify(message.files[i], long + 1);
                    if (error)
                        return "files." + error;
                }
            }
            if (message.labels != null && message.hasOwnProperty("labels")) {
                if (!$util.isObject(message.labels))
                    return "labels: object expected";
                var key = Object.keys(message.labels);
                for (var i = 0; i < key.length; ++i)
                    if (!$util.isString(message.labels[key[i]]))
                        return "labels: string{k:string} expected";
            }
            if (message.modifiedNodeUris != null && message.hasOwnProperty("modifiedNodeUris")) {
                if (!Array.isArray(message.modifiedNodeUris))
                    return "modifiedNodeUris: array expected";
                for (var i = 0; i < message.modifiedNodeUris.length; ++i)
                    if (!$util.isString(message.modifiedNodeUris[i]))
                        return "modifiedNodeUris: string[] expected";
            }
            return null;
        };

        /**
         * Creates a CodeCommitRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CodeCommitRequest} CodeCommitRequest
         */
        CodeCommitRequest.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.CodeCommitRequest)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.CodeCommitRequest();
            if (object.taskId != null)
                message.taskId = String(object.taskId);
            if (object.correlationId != null)
                message.correlationId = String(object.correlationId);
            if (object.installation != null) {
                if (typeof object.installation !== "object")
                    throw TypeError(".documentation.CodeCommitRequest.installation: object expected");
                message.installation = $root.documentation.Installation.fromObject(object.installation, long + 1);
            }
            if (object.repository != null) {
                if (typeof object.repository !== "object")
                    throw TypeError(".documentation.CodeCommitRequest.repository: object expected");
                message.repository = $root.documentation.Repository.fromObject(object.repository, long + 1);
            }
            if (object.strategy != null) {
                if (typeof object.strategy !== "object")
                    throw TypeError(".documentation.CodeCommitRequest.strategy: object expected");
                message.strategy = $root.documentation.CommitStrategy.fromObject(object.strategy, long + 1);
            }
            if (object.commitMessage != null)
                message.commitMessage = String(object.commitMessage);
            if (object.idempotencyKey != null)
                message.idempotencyKey = String(object.idempotencyKey);
            if (object.files) {
                if (!Array.isArray(object.files))
                    throw TypeError(".documentation.CodeCommitRequest.files: array expected");
                message.files = [];
                for (var i = 0; i < object.files.length; ++i) {
                    if (typeof object.files[i] !== "object")
                        throw TypeError(".documentation.CodeCommitRequest.files: object expected");
                    message.files[i] = $root.documentation.FileToCommit.fromObject(object.files[i], long + 1);
                }
            }
            if (object.labels) {
                if (typeof object.labels !== "object")
                    throw TypeError(".documentation.CodeCommitRequest.labels: object expected");
                message.labels = {};
                for (var keys = Object.keys(object.labels), i = 0; i < keys.length; ++i) {
                    if (keys[i] === "__proto__")
                        $util.makeProp(message.labels, keys[i]);
                    message.labels[keys[i]] = String(object.labels[keys[i]]);
                }
            }
            if (object.modifiedNodeUris) {
                if (!Array.isArray(object.modifiedNodeUris))
                    throw TypeError(".documentation.CodeCommitRequest.modifiedNodeUris: array expected");
                message.modifiedNodeUris = [];
                for (var i = 0; i < object.modifiedNodeUris.length; ++i)
                    message.modifiedNodeUris[i] = String(object.modifiedNodeUris[i]);
            }
            return message;
        };

        /**
         * Creates a plain object from a CodeCommitRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {documentation.CodeCommitRequest} message CodeCommitRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CodeCommitRequest.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.arrays || options.defaults) {
                object.files = [];
                object.modifiedNodeUris = [];
            }
            if (options.objects || options.defaults)
                object.labels = {};
            if (options.defaults) {
                object.taskId = "";
                object.correlationId = "";
                object.installation = null;
                object.repository = null;
                object.strategy = null;
                object.commitMessage = "";
                object.idempotencyKey = "";
            }
            if (message.taskId != null && message.hasOwnProperty("taskId"))
                object.taskId = message.taskId;
            if (message.correlationId != null && message.hasOwnProperty("correlationId"))
                object.correlationId = message.correlationId;
            if (message.installation != null && message.hasOwnProperty("installation"))
                object.installation = $root.documentation.Installation.toObject(message.installation, options);
            if (message.repository != null && message.hasOwnProperty("repository"))
                object.repository = $root.documentation.Repository.toObject(message.repository, options);
            if (message.strategy != null && message.hasOwnProperty("strategy"))
                object.strategy = $root.documentation.CommitStrategy.toObject(message.strategy, options);
            if (message.commitMessage != null && message.hasOwnProperty("commitMessage"))
                object.commitMessage = message.commitMessage;
            if (message.idempotencyKey != null && message.hasOwnProperty("idempotencyKey"))
                object.idempotencyKey = message.idempotencyKey;
            if (message.files && message.files.length) {
                object.files = [];
                for (var j = 0; j < message.files.length; ++j)
                    object.files[j] = $root.documentation.FileToCommit.toObject(message.files[j], options);
            }
            var keys2;
            if (message.labels && (keys2 = Object.keys(message.labels)).length) {
                object.labels = {};
                for (var j = 0; j < keys2.length; ++j) {
                    if (keys2[j] === "__proto__")
                        $util.makeProp(object.labels, keys2[j]);
                    object.labels[keys2[j]] = message.labels[keys2[j]];
                }
            }
            if (message.modifiedNodeUris && message.modifiedNodeUris.length) {
                object.modifiedNodeUris = [];
                for (var j = 0; j < message.modifiedNodeUris.length; ++j)
                    object.modifiedNodeUris[j] = message.modifiedNodeUris[j];
            }
            return object;
        };

        /**
         * Converts this CodeCommitRequest to JSON.
         * @function toJSON
         * @memberof documentation.CodeCommitRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CodeCommitRequest.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CodeCommitRequest
         * @function getTypeUrl
         * @memberof documentation.CodeCommitRequest
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CodeCommitRequest.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CodeCommitRequest";
        };

        return CodeCommitRequest;
    })();

    documentation.CommitWrapper = (function() {

        /**
         * Properties of a CommitWrapper.
         * @memberof documentation
         * @interface ICommitWrapper
         * @property {documentation.IDocumentationCommitRequest|null} [documentationCommit] CommitWrapper documentationCommit
         * @property {documentation.ICodeCommitRequest|null} [codeCommit] CommitWrapper codeCommit
         * @property {number|null} [retryCount] CommitWrapper retryCount
         * @property {google.protobuf.ITimestamp|null} [firstAttemptAt] CommitWrapper firstAttemptAt
         * @property {string|null} [deadLetterReason] CommitWrapper deadLetterReason
         */

        /**
         * Constructs a new CommitWrapper.
         * @memberof documentation
         * @classdesc Represents a CommitWrapper.
         * @implements ICommitWrapper
         * @constructor
         * @param {documentation.ICommitWrapper=} [properties] Properties to set
         */
        function CommitWrapper(properties) {
            if (properties)
                for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        }

        /**
         * CommitWrapper documentationCommit.
         * @member {documentation.IDocumentationCommitRequest|null|undefined} documentationCommit
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.documentationCommit = null;

        /**
         * CommitWrapper codeCommit.
         * @member {documentation.ICodeCommitRequest|null|undefined} codeCommit
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.codeCommit = null;

        /**
         * CommitWrapper retryCount.
         * @member {number} retryCount
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.retryCount = 0;

        /**
         * CommitWrapper firstAttemptAt.
         * @member {google.protobuf.ITimestamp|null|undefined} firstAttemptAt
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.firstAttemptAt = null;

        /**
         * CommitWrapper deadLetterReason.
         * @member {string} deadLetterReason
         * @memberof documentation.CommitWrapper
         * @instance
         */
        CommitWrapper.prototype.deadLetterReason = "";

        // OneOf field names bound to virtual getters and setters
        var $oneOfFields;

        /**
         * CommitWrapper commit.
         * @member {"documentationCommit"|"codeCommit"|undefined} commit
         * @memberof documentation.CommitWrapper
         * @instance
         */
        Object.defineProperty(CommitWrapper.prototype, "commit", {
            get: $util.oneOfGetter($oneOfFields = ["documentationCommit", "codeCommit"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new CommitWrapper instance using the specified properties.
         * @function create
         * @memberof documentation.CommitWrapper
         * @static
         * @param {documentation.ICommitWrapper=} [properties] Properties to set
         * @returns {documentation.CommitWrapper} CommitWrapper instance
         */
        CommitWrapper.create = function create(properties) {
            return new CommitWrapper(properties);
        };

        /**
         * Encodes the specified CommitWrapper message. Does not implicitly {@link documentation.CommitWrapper.verify|verify} messages.
         * @function encode
         * @memberof documentation.CommitWrapper
         * @static
         * @param {documentation.ICommitWrapper} message CommitWrapper message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommitWrapper.encode = function encode(message, writer) {
            if (!writer)
                writer = $Writer.create();
            if (message.documentationCommit != null && Object.hasOwnProperty.call(message, "documentationCommit"))
                $root.documentation.DocumentationCommitRequest.encode(message.documentationCommit, writer.uint32(/* id 1, wireType 2 =*/10).fork()).ldelim();
            if (message.codeCommit != null && Object.hasOwnProperty.call(message, "codeCommit"))
                $root.documentation.CodeCommitRequest.encode(message.codeCommit, writer.uint32(/* id 2, wireType 2 =*/18).fork()).ldelim();
            if (message.retryCount != null && Object.hasOwnProperty.call(message, "retryCount"))
                writer.uint32(/* id 3, wireType 0 =*/24).int32(message.retryCount);
            if (message.firstAttemptAt != null && Object.hasOwnProperty.call(message, "firstAttemptAt"))
                $root.google.protobuf.Timestamp.encode(message.firstAttemptAt, writer.uint32(/* id 4, wireType 2 =*/34).fork()).ldelim();
            if (message.deadLetterReason != null && Object.hasOwnProperty.call(message, "deadLetterReason"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.deadLetterReason);
            return writer;
        };

        /**
         * Encodes the specified CommitWrapper message, length delimited. Does not implicitly {@link documentation.CommitWrapper.verify|verify} messages.
         * @function encodeDelimited
         * @memberof documentation.CommitWrapper
         * @static
         * @param {documentation.ICommitWrapper} message CommitWrapper message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CommitWrapper.encodeDelimited = function encodeDelimited(message, writer) {
            return this.encode(message, writer).ldelim();
        };

        /**
         * Decodes a CommitWrapper message from the specified reader or buffer.
         * @function decode
         * @memberof documentation.CommitWrapper
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {documentation.CommitWrapper} CommitWrapper
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommitWrapper.decode = function decode(reader, length, error, long) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (long === undefined)
                long = 0;
            if (long > $Reader.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var end = length === undefined ? reader.len : reader.pos + length, message = new $root.documentation.CommitWrapper();
            while (reader.pos < end) {
                var tag = reader.uint32();
                if (tag === error)
                    break;
                switch (tag >>> 3) {
                case 1: {
                        message.documentationCommit = $root.documentation.DocumentationCommitRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 2: {
                        message.codeCommit = $root.documentation.CodeCommitRequest.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 3: {
                        message.retryCount = reader.int32();
                        break;
                    }
                case 4: {
                        message.firstAttemptAt = $root.google.protobuf.Timestamp.decode(reader, reader.uint32(), undefined, long + 1);
                        break;
                    }
                case 5: {
                        message.deadLetterReason = reader.string();
                        break;
                    }
                default:
                    reader.skipType(tag & 7, long);
                    break;
                }
            }
            return message;
        };

        /**
         * Decodes a CommitWrapper message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof documentation.CommitWrapper
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {documentation.CommitWrapper} CommitWrapper
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CommitWrapper.decodeDelimited = function decodeDelimited(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CommitWrapper message.
         * @function verify
         * @memberof documentation.CommitWrapper
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CommitWrapper.verify = function verify(message, long) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                return "maximum nesting depth exceeded";
            var properties = {};
            if (message.documentationCommit != null && message.hasOwnProperty("documentationCommit")) {
                properties.commit = 1;
                {
                    var error = $root.documentation.DocumentationCommitRequest.verify(message.documentationCommit, long + 1);
                    if (error)
                        return "documentationCommit." + error;
                }
            }
            if (message.codeCommit != null && message.hasOwnProperty("codeCommit")) {
                if (properties.commit === 1)
                    return "commit: multiple values";
                properties.commit = 1;
                {
                    var error = $root.documentation.CodeCommitRequest.verify(message.codeCommit, long + 1);
                    if (error)
                        return "codeCommit." + error;
                }
            }
            if (message.retryCount != null && message.hasOwnProperty("retryCount"))
                if (!$util.isInteger(message.retryCount))
                    return "retryCount: integer expected";
            if (message.firstAttemptAt != null && message.hasOwnProperty("firstAttemptAt")) {
                var error = $root.google.protobuf.Timestamp.verify(message.firstAttemptAt, long + 1);
                if (error)
                    return "firstAttemptAt." + error;
            }
            if (message.deadLetterReason != null && message.hasOwnProperty("deadLetterReason"))
                if (!$util.isString(message.deadLetterReason))
                    return "deadLetterReason: string expected";
            return null;
        };

        /**
         * Creates a CommitWrapper message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof documentation.CommitWrapper
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {documentation.CommitWrapper} CommitWrapper
         */
        CommitWrapper.fromObject = function fromObject(object, long) {
            if (object instanceof $root.documentation.CommitWrapper)
                return object;
            if (long === undefined)
                long = 0;
            if (long > $util.recursionLimit)
                throw Error("maximum nesting depth exceeded");
            var message = new $root.documentation.CommitWrapper();
            if (object.documentationCommit != null) {
                if (typeof object.documentationCommit !== "object")
                    throw TypeError(".documentation.CommitWrapper.documentationCommit: object expected");
                message.documentationCommit = $root.documentation.DocumentationCommitRequest.fromObject(object.documentationCommit, long + 1);
            }
            if (object.codeCommit != null) {
                if (typeof object.codeCommit !== "object")
                    throw TypeError(".documentation.CommitWrapper.codeCommit: object expected");
                message.codeCommit = $root.documentation.CodeCommitRequest.fromObject(object.codeCommit, long + 1);
            }
            if (object.retryCount != null)
                message.retryCount = object.retryCount | 0;
            if (object.firstAttemptAt != null) {
                if (typeof object.firstAttemptAt !== "object")
                    throw TypeError(".documentation.CommitWrapper.firstAttemptAt: object expected");
                message.firstAttemptAt = $root.google.protobuf.Timestamp.fromObject(object.firstAttemptAt, long + 1);
            }
            if (object.deadLetterReason != null)
                message.deadLetterReason = String(object.deadLetterReason);
            return message;
        };

        /**
         * Creates a plain object from a CommitWrapper message. Also converts values to other types if specified.
         * @function toObject
         * @memberof documentation.CommitWrapper
         * @static
         * @param {documentation.CommitWrapper} message CommitWrapper
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CommitWrapper.toObject = function toObject(message, options) {
            if (!options)
                options = {};
            var object = {};
            if (options.defaults) {
                object.retryCount = 0;
                object.firstAttemptAt = null;
                object.deadLetterReason = "";
            }
            if (message.documentationCommit != null && message.hasOwnProperty("documentationCommit")) {
                object.documentationCommit = $root.documentation.DocumentationCommitRequest.toObject(message.documentationCommit, options);
                if (options.oneofs)
                    object.commit = "documentationCommit";
            }
            if (message.codeCommit != null && message.hasOwnProperty("codeCommit")) {
                object.codeCommit = $root.documentation.CodeCommitRequest.toObject(message.codeCommit, options);
                if (options.oneofs)
                    object.commit = "codeCommit";
            }
            if (message.retryCount != null && message.hasOwnProperty("retryCount"))
                object.retryCount = message.retryCount;
            if (message.firstAttemptAt != null && message.hasOwnProperty("firstAttemptAt"))
                object.firstAttemptAt = $root.google.protobuf.Timestamp.toObject(message.firstAttemptAt, options);
            if (message.deadLetterReason != null && message.hasOwnProperty("deadLetterReason"))
                object.deadLetterReason = message.deadLetterReason;
            return object;
        };

        /**
         * Converts this CommitWrapper to JSON.
         * @function toJSON
         * @memberof documentation.CommitWrapper
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CommitWrapper.prototype.toJSON = function toJSON() {
            return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the default type url for CommitWrapper
         * @function getTypeUrl
         * @memberof documentation.CommitWrapper
         * @static
         * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
         * @returns {string} The default type url
         */
        CommitWrapper.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
            if (typeUrlPrefix === undefined) {
                typeUrlPrefix = "type.googleapis.com";
            }
            return typeUrlPrefix + "/documentation.CommitWrapper";
        };

        return CommitWrapper;
    })();

    return documentation;
})();

$root.google = (function() {

    /**
     * Namespace google.
     * @exports google
     * @namespace
     */
    var google = {};

    google.protobuf = (function() {

        /**
         * Namespace protobuf.
         * @memberof google
         * @namespace
         */
        var protobuf = {};

        protobuf.Timestamp = (function() {

            /**
             * Properties of a Timestamp.
             * @memberof google.protobuf
             * @interface ITimestamp
             * @property {number|Long|null} [seconds] Timestamp seconds
             * @property {number|null} [nanos] Timestamp nanos
             */

            /**
             * Constructs a new Timestamp.
             * @memberof google.protobuf
             * @classdesc Represents a Timestamp.
             * @implements ITimestamp
             * @constructor
             * @param {google.protobuf.ITimestamp=} [properties] Properties to set
             */
            function Timestamp(properties) {
                if (properties)
                    for (var keys = Object.keys(properties), i = 0; i < keys.length; ++i)
                        if (properties[keys[i]] != null && keys[i] !== "__proto__")
                            this[keys[i]] = properties[keys[i]];
            }

            /**
             * Timestamp seconds.
             * @member {number|Long} seconds
             * @memberof google.protobuf.Timestamp
             * @instance
             */
            Timestamp.prototype.seconds = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

            /**
             * Timestamp nanos.
             * @member {number} nanos
             * @memberof google.protobuf.Timestamp
             * @instance
             */
            Timestamp.prototype.nanos = 0;

            /**
             * Creates a new Timestamp instance using the specified properties.
             * @function create
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {google.protobuf.ITimestamp=} [properties] Properties to set
             * @returns {google.protobuf.Timestamp} Timestamp instance
             */
            Timestamp.create = function create(properties) {
                return new Timestamp(properties);
            };

            /**
             * Encodes the specified Timestamp message. Does not implicitly {@link google.protobuf.Timestamp.verify|verify} messages.
             * @function encode
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {google.protobuf.ITimestamp} message Timestamp message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Timestamp.encode = function encode(message, writer) {
                if (!writer)
                    writer = $Writer.create();
                if (message.seconds != null && Object.hasOwnProperty.call(message, "seconds"))
                    writer.uint32(/* id 1, wireType 0 =*/8).int64(message.seconds);
                if (message.nanos != null && Object.hasOwnProperty.call(message, "nanos"))
                    writer.uint32(/* id 2, wireType 0 =*/16).int32(message.nanos);
                return writer;
            };

            /**
             * Encodes the specified Timestamp message, length delimited. Does not implicitly {@link google.protobuf.Timestamp.verify|verify} messages.
             * @function encodeDelimited
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {google.protobuf.ITimestamp} message Timestamp message or plain object to encode
             * @param {$protobuf.Writer} [writer] Writer to encode to
             * @returns {$protobuf.Writer} Writer
             */
            Timestamp.encodeDelimited = function encodeDelimited(message, writer) {
                return this.encode(message, writer).ldelim();
            };

            /**
             * Decodes a Timestamp message from the specified reader or buffer.
             * @function decode
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @param {number} [length] Message length if known beforehand
             * @returns {google.protobuf.Timestamp} Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Timestamp.decode = function decode(reader, length, error, long) {
                if (!(reader instanceof $Reader))
                    reader = $Reader.create(reader);
                if (long === undefined)
                    long = 0;
                if (long > $Reader.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                var end = length === undefined ? reader.len : reader.pos + length, message = new $root.google.protobuf.Timestamp();
                while (reader.pos < end) {
                    var tag = reader.uint32();
                    if (tag === error)
                        break;
                    switch (tag >>> 3) {
                    case 1: {
                            message.seconds = reader.int64();
                            break;
                        }
                    case 2: {
                            message.nanos = reader.int32();
                            break;
                        }
                    default:
                        reader.skipType(tag & 7, long);
                        break;
                    }
                }
                return message;
            };

            /**
             * Decodes a Timestamp message from the specified reader or buffer, length delimited.
             * @function decodeDelimited
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
             * @returns {google.protobuf.Timestamp} Timestamp
             * @throws {Error} If the payload is not a reader or valid buffer
             * @throws {$protobuf.util.ProtocolError} If required fields are missing
             */
            Timestamp.decodeDelimited = function decodeDelimited(reader) {
                if (!(reader instanceof $Reader))
                    reader = new $Reader(reader);
                return this.decode(reader, reader.uint32());
            };

            /**
             * Verifies a Timestamp message.
             * @function verify
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {Object.<string,*>} message Plain object to verify
             * @returns {string|null} `null` if valid, otherwise the reason why it is not
             */
            Timestamp.verify = function verify(message, long) {
                if (typeof message !== "object" || message === null)
                    return "object expected";
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    return "maximum nesting depth exceeded";
                if (message.seconds != null && message.hasOwnProperty("seconds"))
                    if (!$util.isInteger(message.seconds) && !(message.seconds && $util.isInteger(message.seconds.low) && $util.isInteger(message.seconds.high)))
                        return "seconds: integer|Long expected";
                if (message.nanos != null && message.hasOwnProperty("nanos"))
                    if (!$util.isInteger(message.nanos))
                        return "nanos: integer expected";
                return null;
            };

            /**
             * Creates a Timestamp message from a plain object. Also converts values to their respective internal types.
             * @function fromObject
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {Object.<string,*>} object Plain object
             * @returns {google.protobuf.Timestamp} Timestamp
             */
            Timestamp.fromObject = function fromObject(object, long) {
                if (object instanceof $root.google.protobuf.Timestamp)
                    return object;
                if (long === undefined)
                    long = 0;
                if (long > $util.recursionLimit)
                    throw Error("maximum nesting depth exceeded");
                var message = new $root.google.protobuf.Timestamp();
                if (object.seconds != null)
                    if ($util.Long)
                        (message.seconds = $util.Long.fromValue(object.seconds)).unsigned = false;
                    else if (typeof object.seconds === "string")
                        message.seconds = parseInt(object.seconds, 10);
                    else if (typeof object.seconds === "number")
                        message.seconds = object.seconds;
                    else if (typeof object.seconds === "object")
                        message.seconds = new $util.LongBits(object.seconds.low >>> 0, object.seconds.high >>> 0).toNumber();
                if (object.nanos != null)
                    message.nanos = object.nanos | 0;
                return message;
            };

            /**
             * Creates a plain object from a Timestamp message. Also converts values to other types if specified.
             * @function toObject
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {google.protobuf.Timestamp} message Timestamp
             * @param {$protobuf.IConversionOptions} [options] Conversion options
             * @returns {Object.<string,*>} Plain object
             */
            Timestamp.toObject = function toObject(message, options) {
                if (!options)
                    options = {};
                var object = {};
                if (options.defaults) {
                    if ($util.Long) {
                        var long = new $util.Long(0, 0, false);
                        object.seconds = options.longs === String ? long.toString() : options.longs === Number ? long.toNumber() : long;
                    } else
                        object.seconds = options.longs === String ? "0" : 0;
                    object.nanos = 0;
                }
                if (message.seconds != null && message.hasOwnProperty("seconds"))
                    if (typeof message.seconds === "number")
                        object.seconds = options.longs === String ? String(message.seconds) : message.seconds;
                    else
                        object.seconds = options.longs === String ? $util.Long.prototype.toString.call(message.seconds) : options.longs === Number ? new $util.LongBits(message.seconds.low >>> 0, message.seconds.high >>> 0).toNumber() : message.seconds;
                if (message.nanos != null && message.hasOwnProperty("nanos"))
                    object.nanos = message.nanos;
                return object;
            };

            /**
             * Converts this Timestamp to JSON.
             * @function toJSON
             * @memberof google.protobuf.Timestamp
             * @instance
             * @returns {Object.<string,*>} JSON object
             */
            Timestamp.prototype.toJSON = function toJSON() {
                return this.constructor.toObject(this, $protobuf.util.toJSONOptions);
            };

            /**
             * Gets the default type url for Timestamp
             * @function getTypeUrl
             * @memberof google.protobuf.Timestamp
             * @static
             * @param {string} [typeUrlPrefix] your custom typeUrlPrefix(default "type.googleapis.com")
             * @returns {string} The default type url
             */
            Timestamp.getTypeUrl = function getTypeUrl(typeUrlPrefix) {
                if (typeUrlPrefix === undefined) {
                    typeUrlPrefix = "type.googleapis.com";
                }
                return typeUrlPrefix + "/google.protobuf.Timestamp";
            };

            return Timestamp;
        })();

        return protobuf;
    })();

    return google;
})();

module.exports = $root;
