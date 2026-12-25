import type { PageDictionary } from '../../../core/types'

/** MITRE CWE 名称与标准说明：只用于 GitHub 告警的弱点元数据卡片，不翻译公告正文。 */
export default {
  contextual: [
    [
      'details[data-component="AlertMetadataDetails"] a[href^="https://cwe.mitre.org/data/definitions/"], .js-repository-advisory-details details[name="cwe_summary"] h4 > a[href^="/advisories?query=cwe"], .js-cwe-link[data-cwe-id][data-cwe-name] > span.color-fg-default',
      {
        'Improper Input Validation': '输入验证不当',
        'Improper Authentication': '身份验证不当',
        'Improper Neutralization of Special Elements used in a Command': '命令中的特殊元素处理不当',
        'Untrusted Search Path': '不可信搜索路径',
        'Improper Limitation of a Pathname to a Restricted Directory': '未正确将路径名限制在受限目录内',
        'Relative Path Traversal': '相对路径遍历',
        'Improper Resolution of Path Equivalence': '路径等价关系解析不当',
        'Improper Link Resolution Before File Access': '文件访问前链接解析不当',
        'Improper Neutralization of Special Elements in Output Used by a Downstream Component': '下游组件所用输出中的特殊元素处理不当',
        'Improper Neutralization of Special Elements used in an OS Command': '操作系统命令中的特殊元素处理不当',
        'Improper Neutralization of Input During Web Page Generation': '网页生成期间的输入处理不当',
        'Improper Neutralization of Script-Related HTML Tags in a Web Page': '网页中脚本相关 HTML 标签处理不当',
        'Improper Neutralization of Argument Delimiters in a Command': '命令中的参数分隔符处理不当',
        'XML Injection': 'XML 注入',
        'Improper Neutralization of CRLF Sequences': 'CRLF 序列处理不当',
        'Improper Control of Generation of Code': '代码生成控制不当',
        'Improper Neutralization of Directives in Statically Saved Code': '静态保存代码中的指令处理不当',
        'Improper Neutralization of CRLF Sequences in HTTP Headers': 'HTTP 头中的 CRLF 序列处理不当',
        'Improper Encoding or Escaping of Output': '输出编码或转义不当',
        'Heap-based Buffer Overflow': '堆缓冲区溢出',
        'Improper Restriction of Operations within the Bounds of a Memory Buffer': '内存缓冲区边界内操作限制不当',
        'Improper Restriction of Operations within the Bounds of a Memory Buffe ...': '内存缓冲区边界内操作限制不当',
        'Out-of-bounds Read': '越界读取',
        'Improper Neutralization of Delimiters': '分隔符处理不当',
        'Improper Neutralization of Null Byte or NUL Character': '空字节或 NUL 字符处理不当',
        'Improper Encoding or Decoding of Data': '数据编码或解码不当',
        'Improper Handling of Unicode Encoding': 'Unicode 编码处理不当',
        'Improper Handling of URL Encoding (Hex Encoding)': 'URL 编码处理不当（十六进制编码）',
        'Improper Handling of Case Sensitivity': '大小写敏感性处理不当',
        'Incorrect Behavior Order: Validate Before Canonicalize': '操作顺序错误：先验证后规范化',
        'Integer Overflow or Wraparound': '整数溢出或回绕',
        'Exposure of Sensitive Information to an Unauthorized Actor': '向未授权参与方泄露敏感信息',
        'Uncaught Exception': '未捕获异常',
        'Execution with Unnecessary Privileges': '以不必要的权限执行',
        'Incorrect Privilege Assignment': '权限分配错误',
        'Improper Privilege Management': '权限管理不当',
        'Improper Access Control': '访问控制不当',
        'Authentication Bypass by Spoofing': '通过欺骗绕过身份验证',
        'Improper Check for Certificate Revocation': '证书吊销检查不当',
        'Cleartext Storage of Sensitive Information': '敏感信息的明文存储',
        'Insufficient Verification of Data Authenticity': '数据真实性验证不足',
        'Origin Validation Error': '来源验证错误',
        'Cross-Site Request Forgery': '跨站请求伪造',
        'Time-of-check Time-of-use (TOCTOU) Race Condition': '检查时与使用时的争用条件 (TOCTOU)',
        'Uncontrolled Resource Consumption': '不受控制的资源消耗',
        'Improper Resource Shutdown or Release': '资源关闭或释放不当',
        'Asymmetric Resource Consumption (Amplification)': '非对称资源消耗（放大）',
        'Inefficient Algorithmic Complexity': '算法复杂度低效',
        'Use After Free': '释放后使用',
        'Uncontrolled Search Path Element': '不受控制的搜索路径元素',
        'Unquoted Search Path or Element': '未加引号的搜索路径或元素',
        'Interpretation Conflict': '解释冲突',
        'Unintended Proxy or Intermediary': '非预期的代理或中介',
        'NULL Pointer Dereference': 'NULL 指针解引用',
        'Incorrect Behavior Order: Authorization Before Parsing and Canonicalization': '操作顺序错误：先授权后解析和规范化',
        'Improper Isolation or Compartmentalization': '隔离或分区不当',
        'Exposure of Resource to Wrong Sphere': '向错误的控制域暴露资源',
        'Uncontrolled Recursion': '不受控制的递归',
        'Protection Mechanism Failure': '保护机制失效',
        'Incorrect Comparison': '比较错误',
        'Incorrect Type Conversion or Cast': '类型转换错误',
        'Incorrect Control Flow Scoping': '控制流作用域错误',
        'Allocation of Resources Without Limits or Throttling': '资源分配未设限或未限流',
        'Inclusion of Functionality from Untrusted Control Sphere': '引入来自不可信控制域的功能',
        'Excessive Iteration': '过多迭代',
        'Loop with Unreachable Exit Condition': '退出条件不可达的循环',
        'Access of Resource Using Incompatible Type': '使用不兼容类型访问资源',
        'Missing Authorization': '缺少授权',
        'Hidden Functionality': '隐藏功能',
        'Server-Side Request Forgery': '服务器端请求伪造',
        'Improper Verification of Source of a Communication Channel': '通信通道来源验证不当',
        'Permissive Cross-domain Security Policy with Untrusted Domains': '允许不可信域的宽松跨域安全策略',
        'Improper Restriction of Rendered UI Layers or Frames': '渲染的界面层或框架限制不当',
        'Initialization of a Resource with an Insecure Default': '使用不安全的默认值初始化资源',
        'Improper Validation of Specified Quantity in Input': '输入中指定数量的验证不当',
        'Improper Validation of Syntactic Correctness of Input': '输入语法正确性验证不当',
        'Improperly Controlled Modification of Object Prototype Attributes': '对象原型属性修改控制不当',
        'Inefficient Regular Expression Complexity': '正则表达式复杂度低效',
        'Dependency on Vulnerable Third-Party Component': '依赖存在漏洞的第三方组件'
      }
    ],
    [
      'details[data-component="AlertMetadataDetails"] > div[data-component="Stack"] > span[data-view-component="true"], .js-repository-advisory-details details[name="cwe_summary"] > div > span[data-view-component="true"]',
      {
        'When an actor claims to have a given identity, the product does not prove or insufficiently proves that the claim is correct.':
          '参与方声称具有某一身份时，产品未证明或未充分证明此声明属实。',
        "The product searches for critical resources using an externally-supplied search path that can point to resources that are not under the product's direct control.":
          '产品使用外部提供的搜索路径查找关键资源，而该路径可能指向不受产品直接控制的资源。',
        'The product constructs all or part of a command using externally-influenced input from an upstream component, but it does not neutralize or incorrectly neutralizes special elements that could modify the intended command when it is sent to a downstream component.':
          '产品使用来自上游组件且受外部影响的输入构造命令的全部或部分内容，但未处理或未正确处理可能改变发送给下游组件的预期命令的特殊元素。',
        'The product receives input or data, but it does not validate or incorrectly validates that the input has the properties that are required to process the data safely and correctly.':
          '产品接收输入或数据，但未验证或未正确验证输入是否具备安全且正确处理数据所需的属性。',
        'The product uses external input to construct a pathname that is intended to identify a file or directory that is located underneath a restricted parent directory, but the product does not properly neutralize special elements within the pathname that can cause the pathname to resolve to a location that is outside of the restricted directory.':
          '产品使用外部输入构造路径名，意在指向受限父目录下的文件或目录，但未正确处理路径名中可能使其解析到受限目录之外位置的特殊元素。',
        'The product uses external input to construct a pathname that should be within a restricted directory, but it does not properly neutralize sequences such as .. that can resolve to a location that is outside of that directory.':
          '产品使用外部输入构造本应位于受限目录内的路径名，但未正确处理 .. 等可能解析到该目录之外位置的序列。',
        'The product is vulnerable to file system contents disclosure through path equivalence. Path equivalence involves the use of special characters in file and directory names. The associated manipulations are intended to generate multiple names for the same object.':
          '产品可能因路径等价关系而泄露文件系统内容。路径等价关系涉及在文件名和目录名中使用特殊字符。相关操作旨在为同一对象生成多个名称。',
        'The product attempts to access a file based on the filename, but it does not properly prevent that filename from identifying a link or shortcut that resolves to an unintended resource.':
          '产品尝试根据文件名访问文件，但未正确防止该文件名指向解析到非预期资源的链接或快捷方式。',
        'The product constructs all or part of a command, data structure, or record using externally-influenced input from an upstream component, but it does not neutralize or incorrectly neutralizes special elements that could modify how it is parsed or interpreted when it is sent to a downstream component.':
          '产品使用来自上游组件且受外部影响的输入构造命令、数据结构或记录的全部或部分内容，但未处理或未正确处理其中的特殊元素，导致发送给下游组件时其解析或解释方式可能改变。',
        'The product constructs all or part of an OS command using externally-influenced input from an upstream component, but it does not neutralize or incorrectly neutralizes special elements that could modify the intended OS command before it is sent to a downstream component.':
          '产品使用来自上游组件且受外部影响的输入构造操作系统命令的全部或部分内容，但在发送给下游组件之前，未处理或未正确处理可能改变预期操作系统命令的特殊元素。',
        'The product does not neutralize or incorrectly neutralizes user-controllable input before it is placed in output that is used as a web page that is served to other users.':
          '产品在将用户可控的输入放入作为网页提供给其他用户的输出之前，未处理或未正确处理该输入。',
        'The product receives input from an upstream component, but it does not neutralize or incorrectly neutralizes special characters such as <, >, and & that could be interpreted as web-scripting elements when they are sent to a downstream component that processes web pages.':
          '产品接收来自上游组件的输入，但未处理或未正确处理 <、> 和 & 等特殊字符，导致它们在发送给处理网页的下游组件时可能被解释为网页脚本元素。',
        'The product constructs a string for a command to be executed by a separate component in another control sphere, but it does not properly delimit the intended arguments, options, or switches within that command string.':
          '产品构造了一个命令字符串，供另一控制域中的独立组件执行，但未在该命令字符串中正确分隔预期的参数、选项或开关。',
        'The product does not properly neutralize special elements that are used in XML, allowing attackers to modify the syntax, content, or commands of the XML before it is processed by an end system.':
          '产品未处理或未正确处理 XML 中使用的特殊元素，使攻击者能够在 XML 由最终系统处理之前修改其语法、内容或命令。',
        'The product uses CRLF (carriage return line feeds) as a special element, e.g. to separate lines or records, but it does not neutralize or incorrectly neutralizes CRLF sequences from inputs.':
          '产品将 CRLF（回车换行符）用作特殊元素，例如分隔行或记录，但未处理或未正确处理输入中的 CRLF 序列。',
        'The product constructs all or part of a code segment using externally-influenced input from an upstream component, but it does not neutralize or incorrectly neutralizes special elements that could modify the syntax or behavior of the intended code segment.':
          '产品使用来自上游组件且受外部影响的输入构造代码段的全部或部分内容，但未处理或未正确处理可能改变预期代码段语法或行为的特殊元素。',
        'The product receives input from an upstream component, but it does not neutralize or incorrectly neutralizes code syntax before inserting the input into an executable resource, such as a library, configuration file, or template.':
          '产品接收来自上游组件的输入，但在将输入插入库、配置文件或模板等可执行资源之前，未处理或未正确处理代码语法。',
        'The product receives data from an HTTP agent/component (e.g., web server, proxy, browser, etc.), but it does not neutralize or incorrectly neutralizes CR and LF characters before the data is included in outgoing HTTP headers.':
          '产品接收来自 HTTP 代理或组件（例如 Web 服务器、代理、浏览器等）的数据，但在将数据放入发出的 HTTP 头之前，未处理或未正确处理 CR 和 LF 字符。',
        'The product prepares a structured message for communication with another component, but encoding or escaping of the data is either missing or done incorrectly. As a result, the intended structure of the message is not preserved.':
          '产品为与另一组件通信准备结构化消息，但未对数据进行编码或转义，或处理方式不正确。因此，消息的预期结构未能保留。',
        'The product writes past the end of a buffer that was allocated on the heap.': '产品写入的数据超出了在堆上分配的缓冲区末尾。',
        'The product reads data past the end, or before the beginning, of the intended buffer.':
          '产品读取了预期缓冲区末尾之后或起始位置之前的数据。',
        'The product does not neutralize or incorrectly neutralizes delimiters.': '产品未处理或未正确处理分隔符。',
        'The product receives input from an upstream component, but it does not neutralize or incorrectly neutralizes NUL characters or null bytes when they are sent to a downstream component.':
          '产品接收来自上游组件的输入，但在将其发送给下游组件时，未处理或未正确处理 NUL 字符或空字节。',
        'The product does not properly encode or decode data, resulting in unexpected values that are not equivalent to the original data.':
          '产品未正确对数据进行编码或解码，导致产生与原始数据不等价的意外值。',
        'The product does not properly handle when an input contains Unicode encoding.': '产品未正确处理输入包含 Unicode 编码的情况。',
        'The product does not properly handle when all or part of an input has been URL encoded.':
          '产品未正确处理输入的全部或部分内容经过 URL 编码的情况。',
        'The product does not properly account for differences in case sensitivity when accessing or determining the properties of a resource, leading to inconsistent results.':
          '产品在访问资源或确定资源属性时，未正确考虑大小写敏感性的差异，导致结果不一致。',
        'The product validates input before it is canonicalized.': '产品在规范化输入之前验证输入。',
        'The product performs a calculation that can produce an integer overflow or wraparound when the logic assumes that the resulting value will always be larger than the original value. This occurs when an integer value is incremented to a value that is too large to store in the associated representation. When this occurs, the value may become a very small or negative number.':
          '产品执行的计算可能产生整数溢出或回绕，而逻辑却假定结果值始终大于原始值。当整数值递增到超出相应表示形式存储范围的值时，就会发生这种情况。此时，该值可能变成一个很小的数或负数。',
        'The product exposes sensitive information to an actor that is not explicitly authorized to have access to that information.':
          '产品向未被明确授权访问敏感信息的参与方泄露该信息。',
        'An exception is thrown from a function, but it is not caught.': '函数抛出了异常，但未捕获该异常。',
        'The product performs an operation at a privilege level that is higher than the minimum level required, which creates new weaknesses or amplifies the consequences of other weaknesses.':
          '产品执行操作时使用的权限级别高于所需的最低级别，从而产生新的弱点或加重其他弱点的后果。',
        'A product incorrectly assigns a privilege to a particular actor, creating an unintended sphere of control for that actor.':
          '产品错误地向特定参与方分配权限，为该参与方创建了非预期的控制域。',
        'The product does not properly assign, modify, track, or check privileges for an actor, creating an unintended sphere of control for that actor.':
          '产品未正确分配、修改、跟踪或检查参与方的权限，为该参与方创建了非预期的控制域。',
        'The product does not restrict or incorrectly restricts access to a resource from an unauthorized actor.':
          '产品未限制或未正确限制未授权参与方对资源的访问。',
        'This attack-focused weakness is caused by incorrectly implemented authentication schemes that are subject to spoofing attacks.':
          '这种以攻击为中心的弱点由身份验证方案实现不正确引起，使其容易受到欺骗攻击。',
        'The product does not check or incorrectly checks the revocation status of a certificate.':
          '产品未检查或未正确检查证书的吊销状态。',
        'The product stores sensitive information in cleartext within a resource that might be accessible to another control sphere.':
          '产品将敏感信息以明文形式存储在可能被其他控制域访问的资源中。',
        'The product does not sufficiently verify the origin or authenticity of data, in a way that causes it to accept invalid data.':
          '产品未充分验证数据的来源或真实性，导致其接受无效数据。',
        'The product does not properly verify that the source of data or communication is valid.':
          '产品未正确验证数据或通信的来源是否有效。',
        'The web application does not, or cannot, sufficiently verify whether a request was intentionally provided by the user who sent the request, which could have originated from an unauthorized actor.':
          'Web 应用程序未能或无法充分验证请求是否由发送该请求的用户有意提供，而该请求可能源自未授权参与方。',
        "The product checks the state of a resource before using that resource, but the resource's state can change between the check and the use in a way that invalidates the results of the check.":
          '产品在使用资源之前检查资源的状态，但资源的状态可能在检查与使用之间发生变化，使检查结果失效。',
        'The product does not properly control the allocation and maintenance of a limited resource.':
          '产品未正确控制有限资源的分配和维护。',
        'The product does not release or incorrectly releases a resource before it is made available for re-use.':
          '产品在资源可供重用之前，未释放或未正确释放该资源。',
        "The product does not properly control situations in which an adversary can cause the product to consume or produce excessive resources without requiring the adversary to invest equivalent work or otherwise prove authorization, i.e., the adversary's influence is asymmetric.":
          '产品未正确控制以下情况：攻击者无需投入对等的工作量或以其他方式证明已获授权，就能使产品消耗或产生过多资源，即攻击者的影响是不对称的。',
        'An algorithm in a product has an inefficient worst-case computational complexity that may be detrimental to system performance and can be triggered by an attacker, typically using crafted manipulations that ensure that the worst case is being reached.':
          '产品中的某个算法具有低效的最坏情况计算复杂度，可能损害系统性能，攻击者通常可通过精心构造的操作确保触发该最坏情况。',
        'The product reuses or references memory after it has been freed. At some point afterward, the memory may be allocated again and saved in another pointer, while the original pointer references a location somewhere within the new allocation. Any operations using the original pointer are no longer valid because the memory belongs to the code that operates on the new pointer.':
          '产品在内存释放后再次使用或引用该内存。之后某个时刻，该内存可能被重新分配并保存到另一指针中，而原始指针仍指向新分配区域内的某个位置。此时，使用原始指针的任何操作都不再有效，因为该内存属于操作新指针的代码。',
        'The product uses a fixed or controlled search path to find resources, but one or more locations in that path can be under the control of unintended actors.':
          '产品使用固定或受控的搜索路径查找资源，但该路径中的一个或多个位置可能受非预期参与方控制。',
        'The product uses a search path that contains an unquoted element, in which the element contains whitespace or other separators. This can cause the product to access resources in a parent path.':
          '产品使用的搜索路径包含未加引号的元素，而该元素中包含空白或其他分隔符。这可能导致产品访问父路径中的资源。',
        "Product A handles inputs or steps differently than Product B, which causes A to perform incorrect actions based on its perception of B's state.":
          '产品 A 处理输入或步骤的方式与产品 B 不同，导致 A 基于其对 B 状态的理解执行错误操作。',
        "The product receives a request, message, or directive from an upstream component, but the product does not sufficiently preserve the original source of the request before forwarding the request to an external actor that is outside of the product's control sphere.":
          '产品接收来自上游组件的请求、消息或指令，但在将请求转发给产品控制域之外的外部参与方之前，未充分保留请求的原始来源。',
        'The product dereferences a pointer that it expects to be valid but is NULL.': '产品对一个预期有效但实际为 NULL 的指针进行解引用。',
        'If a web server does not fully parse requested URLs before it examines them for authorization, it may be possible for an attacker to bypass authorization protection.':
          '如果 Web 服务器在检查所请求 URL 的授权之前未对其进行完整解析，攻击者就可能绕过授权保护。',
        'The product does not properly compartmentalize or isolate functionality, processes, or resources that require different privilege levels, rights, or permissions.':
          '产品未正确划分或隔离需要不同权限级别、权利或权限的功能、进程或资源。',
        'The product exposes a resource to the wrong control sphere, providing unintended actors with inappropriate access to the resource.':
          '产品向错误的控制域暴露资源，使非预期参与方获得对该资源的不当访问权限。',
        'The product does not properly control the amount of recursion that takes place, consuming excessive resources, such as allocated memory or the program stack.':
          '产品未正确控制递归次数，消耗了过多资源，例如已分配的内存或程序栈。',
        'The product does not use or incorrectly uses a protection mechanism that provides sufficient defense against directed attacks against the product.':
          '产品未使用或未正确使用能够充分防御针对产品的定向攻击的保护机制。',
        'The product compares two entities in a security-relevant context, but the comparison is incorrect.':
          '产品在安全相关情境中比较两个实体，但比较方式不正确。',
        'The product does not correctly convert an object, resource, or structure from one type to a different type.':
          '产品未正确将对象、资源或结构从一种类型转换为另一种类型。',
        'The product does not properly return control flow to the proper location after it has completed a task or detected an unusual condition.':
          '产品在完成任务或检测到异常情况后，未正确将控制流返回到适当位置。',
        'The product allocates a reusable resource or group of resources on behalf of an actor without imposing any intended restrictions on the size or number of resources that can be allocated.':
          '产品代表参与方分配可重用的资源或资源组，但未按预期限制可分配资源的大小或数量。',
        'The product imports, requires, or includes executable functionality (such as a library) from a source that is outside of the intended control sphere.':
          '产品从预期控制域之外的来源导入、加载或包含可执行功能（例如库）。',
        'The product performs an iteration or loop without sufficiently limiting the number of times that the loop is executed.':
          '产品执行迭代或循环时，未充分限制循环的执行次数。',
        'The product contains an iteration or loop with an exit condition that cannot be reached, i.e., an infinite loop.':
          '产品包含退出条件无法达到的迭代或循环，即无限循环。',
        'The product allocates or initializes a resource such as a pointer, object, or variable using one type, but it later accesses that resource using a type that is incompatible with the original type.':
          '产品使用一种类型分配或初始化指针、对象或变量等资源，但之后使用与原始类型不兼容的类型访问该资源。',
        'The product does not perform an authorization check when an actor attempts to access a resource or perform an action.':
          '参与方尝试访问资源或执行操作时，产品未执行授权检查。',
        "The product contains functionality that is not documented, not part of the specification, and not accessible through an interface or command sequence that is obvious to the product's users or administrators.":
          '产品包含未记载于文档、不属于规范，且无法通过产品用户或管理员容易发现的界面或命令序列访问的功能。',
        'The web server receives a URL or similar request from an upstream component and retrieves the contents of this URL, but it does not sufficiently ensure that the request is being sent to the expected destination.':
          'Web 服务器从上游组件接收 URL 或类似请求并获取该 URL 的内容，但未充分确保请求正被发送到预期目标。',
        'The product establishes a communication channel to handle an incoming request that has been initiated by an actor, but it does not properly verify that the request is coming from the expected origin.':
          '产品建立通信通道来处理参与方发起的传入请求，但未正确验证该请求是否来自预期来源。',
        'The product uses a web-client protection mechanism such as a Content Security Policy (CSP) or cross-domain policy file, but the policy includes untrusted domains with which the web client is allowed to communicate.':
          '产品使用内容安全策略 (CSP) 或跨域策略文件等 Web 客户端保护机制，但策略中包含允许 Web 客户端与之通信的不可信域。',
        'The web application does not restrict or incorrectly restricts frame objects or UI layers that belong to another application or domain.':
          'Web 应用程序未限制或未正确限制属于其他应用程序或域的框架对象或界面层。',
        "The product initializes or sets a resource with a default that is intended to be changed by the product's installer, administrator, or maintainer, but the default is not secure.":
          '产品使用默认值初始化或设置资源，预期由产品的安装人员、管理员或维护者更改该值，但该默认值并不安全。',
        'The product receives input that is expected to specify a quantity (such as size or length), but it does not validate or incorrectly validates that the quantity has the required properties.':
          '产品接收预期用于指定数量（如大小或长度）的输入，但未验证或未正确验证该数量是否具备所需属性。',
        'The product receives input that is expected to be well-formed - i.e., to comply with a certain syntax - but it does not validate or incorrectly validates that the input complies with the syntax.':
          '产品接收的输入预期格式正确，即符合特定语法，但未验证或未正确验证该输入是否符合语法。',
        'The product receives input from an upstream component that specifies attributes that are to be initialized or updated in an object, but it does not properly control modifications of attributes of the object prototype.':
          '产品从上游组件接收输入，用于指定对象中待初始化或更新的属性，但未正确控制对对象原型属性的修改。',
        'The product uses a regular expression with a worst-case computational complexity that is inefficient and possibly exponential.':
          '产品使用的正则表达式在最坏情况下具有低效且可能呈指数级的计算复杂度。',
        'The product has a dependency on a third-party component that contains one or more known vulnerabilities.':
          '产品依赖的第三方组件包含一个或多个已知漏洞。'
      }
    ]
  ]
} satisfies PageDictionary
