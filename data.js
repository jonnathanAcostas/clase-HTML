const mindMapData = {
  id: "root",
  label: "Diseño y Arquitectura de Software",
  category: "root",
  summary:
    "Dominio global sobre la concepción, modelado, estructuración y resiliencia de sistemas de software profesionales.",
  deQueTrata:
    "Conjunto de disciplinas, principios, patrones y modelos que transforman requerimientos informales de negocio en especificaciones técnicas sólidas, eficientes y mantenibles.",
  paraQueSirve:
    "Sirve para construir software de alta calidad, previniendo fallos costosos, permitiendo la escalabilidad operativa y garantizando que el sistema sea fácil de mantener y evolucionar con el tiempo.",
  description:
    "Dominio global que abarca los conceptos, principios, modelos, atributos de calidad, persistencia y resiliencia en la construcción de sistemas de software sólidos.",
  keyPoints: [
    "Transforma los requerimientos de negocio en estructuras técnicas ejecutables.",
    "Asegura la mantenibilidad, escalabilidad y calidad del sistema.",
    "Aplica principios de ingeniería, patrones y modelos estandarizados (UML).",
  ],
  children: [
    {
      id: "fundamentos",
      label: "Fundamentos y Contexto",
      category: "fundamentos",
      color: "#3b82f6",
      summary:
        "Bases conceptuales del diseño, su contexto operativo y su diferencia con el análisis y la arquitectura.",
      deQueTrata:
        "Fase de la ingeniería de software dedicada a definir la estructura interna, módulos, interfaces y componentes del sistema antes de comenzar la codificación.",
      paraQueSirve:
        "Sirve para organizar el desarrollo, estimar costos y tiempos con precisión, y evitar reescrituras masivas de código en etapas avanzadas del proyecto.",
      description:
        "Conceptos base sobre qué es el diseño, su lugar en el ciclo de vida y cómo se diferencia de otras etapas.",
      keyPoints: [
        "Establece los cimientos del software antes de codificar.",
        "Diferencia las fases de comprensión (análisis), estructura (diseño) y decisiones globales (arquitectura).",
      ],
      children: [
        {
          id: "conceptos-generales",
          label: "Conceptos Generales de Diseño",
          category: "fundamentos",
          summary:
            "Definición de la arquitectura, componentes, interfaces y estructuras de datos del software.",
          deQueTrata:
            "Trata del proceso de tomar las necesidades del usuario y traducirlas en un plano o modelo técnico detallado que especifica cómo se construirá el sistema.",
          paraQueSirve:
            "Sirve para dar a los desarrolladores una guía clara de implementación, garantizando que todos los componentes encajen de forma coherente.",
          description:
            "El diseño de software es la disciplina que toma los requerimientos (qué debe hacer el sistema) y los traduce en una representación estructurada o plano técnico (cómo lo hará).",
          keyPoints: [
            "Es un proceso iterativo de resolución de problemas.",
            "Produce modelos visuales o especificaciones antes de escribir código.",
            "Equilibra requisitos funcionales y atributos de calidad.",
          ],
          example:
            "Crear planos arquitectónicos y de fontanería antes de edificar una casa.",
        },
        {
          id: "contexto-diseno",
          label: "Contexto del Diseño de Software",
          category: "fundamentos",
          summary:
            "Entorno técnico, organizacional y operativo en el que se concibe y ejecuta el software.",
          deQueTrata:
            "Trata de los factores externos que condicionan el diseño: normativas legales, presupuesto, infraestructura disponible y el dominio específico del negocio.",
          paraQueSirve:
            "Sirve para asegurar que la solución propuesta sea viable en el mundo real y no solo en teoría, respetando las restricciones de la empresa.",
          description:
            "El contexto del diseño incluye las restricciones del proyecto, los estándares tecnológicos de la organización, el dominio del negocio y la infraestructura de despliegue.",
          keyPoints: [
            "Condicionado por el dominio del negocio (ej. banca vs. videojuegos).",
            "Influenciado por las tecnologías de destino e infraestructura.",
            "Debe responder a regulaciones de seguridad y privacidad.",
          ],
          example:
            "Diseñar un sistema bancario exige contexto estricto de auditoría, cifrado y cumplimiento legal (PCI-DSS).",
        },
        {
          id: "importancia-ciclo-vida",
          label: "Importancia en el Ciclo de Vida (SDLC)",
          category: "fundamentos",
          summary:
            "Posición estratégica del diseño como reductor de costos y riesgos en el desarrollo.",
          deQueTrata:
            "Trata de la integración del diseño dentro del ciclo de vida del desarrollo de software (SDLC) para validar ideas antes de programar.",
          paraQueSirve:
            "Sirve para reducir drásticamente el costo de corrección de errores, ya que solucionar un fallo en diseño cuesta hasta 100 veces menos que corregirlo en producción.",
          description:
            "El diseño actúa como puente entre la recolección de requisitos y la implementación, minimizando la deuda técnica y garantizando la calidad.",
          keyPoints: [
            "Evita el 'código espagueti' y la deuda técnica prematura.",
            "Permite estimaciones de esfuerzo y tiempos más precisas.",
            "Facilita la distribución del trabajo entre los miembros del equipo.",
          ],
          example:
            "Un fallo detectado en la fase de diagrama UML toma 10 minutos en arreglarse; en producción requiere semanas de parcheo.",
        },
        {
          id: "analisis-diseno-arquitectura",
          label: "Análisis vs. Diseño vs. Arquitectura",
          category: "fundamentos",
          summary:
            "Tres niveles de abstracción complementarios en el proceso de ingeniería.",
          deQueTrata:
            "Trata de diferenciar el QUÉ (Análisis), el CÓMO GLOBAL (Arquitectura: frameworks, patrones principales) y el CÓMO DETALLADO (Diseño: clases, algoritmos).",
          paraQueSirve:
            "Sirve para asignar responsabilidades claras a cada etapa y evitar mezclar decisiones estratégicas de alto nivel con detalles tácticos de código.",
          description:
            "El **Análisis** comprende el problema. La **Arquitectura** toma las decisiones estructurales globales difíciles de cambiar. El **Diseño** especifica la lógica interna de los componentes.",
          keyPoints: [
            "Análisis: Dominio del problema y requerimientos del usuario.",
            "Arquitectura: Decisiones de alto nivel (microservicios, BD, tecnologías).",
            "Diseño detallado: Estructura interna de clases, métodos e interfaces.",
          ],
          example:
            "Análisis: 'Necesitamos procesar pagos'. Arquitectura: 'Usaremos Microservicios con Kafka'. Diseño: 'Clase PaymentProcessor con método process()'.",
        },
        {
          id: "proceso-diseno",
          label: "Proceso de Diseño de Software",
          category: "fundamentos",
          summary:
            "Fases sistemáticas e iterativas para construir la solución técnica.",
          deQueTrata:
            "Trata de la secuencia ordenada de actividades: desde el análisis de requerimientos hasta el diseño arquitectónico, de datos, de interfaces y su posterior evaluación.",
          paraQueSirve:
            "Sirve para garantizar un método estructurado y repetible que transforme requerimientos abstractos en especificaciones listas para codificar.",
          description:
            "Comprende fases iterativas de análisis de diseño, diseño arquitectónico, diseño de interfaces, diseño de persistencia y revisiones formales.",
          keyPoints: [
            "Proceso iterativo e incremental.",
            "Genera artefactos como diagramas UML, contratos API y esquemas de BD.",
            "Incluye revisiones de pares para validar la arquitectura.",
          ],
          example:
            "Requerimientos -> Boceto de Arquitectura -> Diagrama UML -> Especificación OpenAPI -> Revisión de Código.",
        },
      ],
    },
    {
      id: "principios",
      label: "Principios de Diseño",
      category: "principios",
      color: "#10b981",
      summary:
        "Reglas fundamentales para escribir código mantenible, desacoplado y elegante.",
      deQueTrata:
        "Conjunto de directrices probadas (SOLID, GRASP, DRY) que guían la organización de objetos, clases y funciones en el software.",
      paraQueSirve:
        "Sirve para prevenir que el sistema se vuelva rígido o frágil, permitiendo realizar cambios futuros con rapidez y bajo riesgo.",
      description:
        "Directrices y buenas prácticas para construir código limpio, mantenible y flexible.",
      keyPoints: [
        "Base de la programación orientada a objetos moderna.",
        "Promueve el desacoplamiento y la alta cohesión.",
      ],
      children: [
        {
          id: "abstraccion",
          label: "Abstracción",
          category: "principios",
          summary:
            "Simplificación de la complejidad ocultando detalles y mostrando solo lo relevante.",
          deQueTrata:
            "Trata de capturar las características esenciales de un elemento omitiendo sus detalles de implementación complejos o no pertinentes.",
          paraQueSirve:
            "Sirve para reducir la carga mental del programador, permitiéndole interactuar con componentes complejos a través de interfaces sencillas.",
          description:
            "La abstracción permite centrarse en 'qué hace' un componente en lugar de 'cómo lo hace', creando capas de software comprensibles.",
          keyPoints: [
            "Elimina detalles irrelevantes para el contexto actual.",
            "Se implementa mediante interfaces, clases abstractas o contratos de servicio.",
            "Aumenta la reutilización del código.",
          ],
          example:
            "Un automóvil expone pedales y volante (abstracción), ocultando la inyección de combustible y la termodinámica interna.",
        },
        {
          id: "modularidad",
          label: "Modularidad",
          category: "principios",
          summary:
            "División del software en partes independientes y bien delimitadas.",
          deQueTrata:
            "Trata de descomponer un sistema complejo en módulos o paquetes más pequeños, autónomos y con límites claros.",
          paraQueSirve:
            "Sirve para permitir que múltiples desarrolladores trabajen en paralelo, facilitando las pruebas unitarias y la sustitución de partes del sistema.",
          description:
            "Consiste en empaquetar funciones relacionadas en módulos independientes que pueden compilarse y mantenerse por separado.",
          keyPoints: [
            "Facilita el trabajo colaborativo en equipos grandes.",
            "Permite la compilación y prueba independiente.",
            "Los módulos deben ser autónomos y reutilizables.",
          ],
          example:
            "Un e-commerce dividido en módulo de Catálogo, módulo de Carrito y módulo de Facturación.",
        },
        {
          id: "encapsulamiento",
          label: "Encapsulamiento",
          category: "principios",
          summary:
            "Protección del estado interno de un objeto mediante acceso restringido.",
          deQueTrata:
            "Trata de agrupar variables y métodos en una clase y restringir el acceso directo al estado mediante modificadores de acceso (private, protected).",
          paraQueSirve:
            "Sirve para evitar que código externo modifique de forma indebida el estado interno de un objeto, previniendo errores impredecibles.",
          description:
            "Mecanismo que agrupa datos y comportamientos en una unidad y expone solo métodos controlados para interactuar con ellos.",
          keyPoints: [
            "Protege la integridad de los datos (invariantes de clase).",
            "Oculta la implementación interna de los cambios externos.",
            "Expone solo interfaces públicas seguras.",
          ],
          example:
            "La clase `CuentaBancaria` mantiene `balance` privado y exige usar `depositar()` o `retirar()` con validaciones.",
        },
        {
          id: "separacion-responsabilidades",
          label: "Separación de Responsabilidades (SoC)",
          category: "principios",
          summary:
            "Asignación de una sola preocupación técnica o de negocio a cada módulo.",
          deQueTrata:
            "Trata de organizar el código de modo que cada sección se encargue exclusivamente de una responsabilidad (ej. UI, Negocio, Persistencia).",
          paraQueSirve:
            "Sirve para evitar clases gigantes de difícil mantenimiento y permitir modificar una capa (como la base de datos) sin alterar la interfaz visual.",
          description:
            "Separation of Concerns (SoC) busca dividir una aplicación en capas o componentes con funciones no solapadas.",
          keyPoints: [
            "Evita la creación de objetos 'Dios' (God Objects).",
            "Facilita las pruebas unitarias y la refactorización.",
            "Fundamento de patrones de arquitectura como MVC o Hexagonal.",
          ],
          example:
            "Separar la vista HTML, la lógica de cálculo en Java y las consultas SQL en clases independientes.",
        },
        {
          id: "cohesion",
          label: "Cohesión",
          category: "principios",
          summary:
            "Grado de concentración funcional entre los elementos de una clase o módulo.",
          deQueTrata:
            "Trata de qué tan enfocados e íntimamente relacionados están los métodos y variables dentro de un mismo módulo.",
          paraQueSirve:
            "Sirve para lograr **Alta Cohesión**, asegurando que cada clase haga una sola cosa y la haga extremadamente bien, simplificando su reuso.",
          description:
            "La cohesión mide el enfoque funcional de un módulo. En buen diseño se busca Alta Cohesión y Bajo Acoplamiento.",
          keyPoints: [
            "Alta Cohesión = Modulo enfocado en un propósito único.",
            "Baja Cohesión = Mezcla de responsabilidades no relacionadas.",
            "Directamente relacionada con el principio de Responsabilidad Única (SRP).",
          ],
          example:
            "Una clase `CalculadoraImpuestos` que solo calcula tributos tiene alta cohesión; si también envía emails tiene baja cohesión.",
        },
        {
          id: "acoplamiento",
          label: "Acoplamiento",
          category: "principios",
          summary:
            "Nivel de interdependencia y conocimiento entre diferentes clases o módulos.",
          deQueTrata:
            "Trata del grado en que un módulo requiere a otro para poder funcionar o cuántos detalles internos conoce de él.",
          paraQueSirve:
            "Sirve para buscar un **Bajo Acoplamiento**, permitiendo modificar o reemplazar un módulo sin causar fallos en cadena en el resto del sistema.",
          description:
            "El acoplamiento mide las dependencias entre módulos. El objetivo es usar interfaces para desvincular las implementaciones concretas.",
          keyPoints: [
            "Alto Acoplamiento = Modificar una clase rompe muchas otras.",
            "Bajo Acoplamiento = Los componentes son intercambiables y testeables.",
            "Se reduce mediante inyección de dependencias e interfaces.",
          ],
          example:
            "Depender de una interfaz `Notificador` en lugar de acoplarse directamente a `ServidorSMTPCorreoImpl`.",
        },
        {
          id: "reutilizacion",
          label: "Reutilización de Software",
          category: "principios",
          summary:
            "Uso de artefactos, librerías o patrones existentes para construir nuevo software.",
          deQueTrata:
            "Trata de aprovechar componentes de código, frameworks o diseños probados en lugar de reinventar la rueda en cada proyecto.",
          paraQueSirve:
            "Sirve para acelerar el desarrollo, reducir costos y elevar la calidad del software utilizando soluciones maduras y testeadas.",
          description:
            "Práctica de emplear código previamente desarrollado y verificado para construir nuevas aplicaciones.",
          keyPoints: [
            "Disminuye significativamente el tiempo de salida al mercado.",
            "Aumenta la confiabilidad al usar software ampliamente probado.",
            "Se aplica mediante módulos, paquetes NPM/Maven y patrones de diseño.",
          ],
          example:
            "Usar la biblioteca `Jackson` para parsear JSON en lugar de programar un analizador de texto propio.",
        },
      ],
    },
    {
      id: "calidad",
      label: "Atributos de Calidad (NFRs)",
      category: "calidad",
      color: "#8b5cf6",
      summary:
        "Requerimientos no funcionales que garantizan la excelencia operativa del sistema.",
      deQueTrata:
        "Conjunto de características (escalabilidad, disponibilidad, rendimiento, mantenibilidad) que determinan cómo opera el sistema.",
      paraQueSirve:
        "Sirve para garantizar la satisfacción del usuario y la continuidad operativa bajo condiciones exigentes en producción.",
      description:
        "Requerimientos no funcionales que determinan el comportamiento operacional y la excelencia del software.",
      keyPoints: [
        "Miden la 'efectividad' y supervivencia del sistema en producción.",
        "Impulsan las decisiones de arquitectura de alto nivel.",
      ],
      children: [
        {
          id: "calidad-software",
          label: "Calidad del Software",
          category: "calidad",
          summary:
            "Grado de excelencia con el que el software satisface las expectativas del usuario y estándares técnicos.",
          deQueTrata:
            "Trata de la evaluación integral del software en sus dimensiones interna (código limpio, mantenible) y externa (usabilidad, velocidad).",
          paraQueSirve:
            "Sirve para asegurar productos libres de defectos críticos y sostenibles tecnológicamente en el tiempo.",
          description:
            "La calidad abarca la satisfacción funcional y el cumplimiento de estándares internacionales como ISO/IEC 25010.",
          keyPoints: [
            "Evaluada en dos dimensiones: Interna (código) y Externa (usuario).",
            "Guiada por modelos de calidad estándar (ISO 25010).",
            "Garantizada mediante control de calidad (QA) y revisiones de diseño.",
          ],
          example:
            "Un sistema veloz pero con código inmanteniable quebrará cuando se necesiten cambios de negocio.",
        },
        {
          id: "mantenibilidad",
          label: "Mantenibilidad",
          category: "calidad",
          summary:
            "Facilidad para corregir, mejorar y adaptar el código con seguridad.",
          deQueTrata:
            "Trata de qué tan sencillo y seguro es para un desarrollador entender, modificar o ampliar el sistema sin romper funciones existentes.",
          paraQueSirve:
            "Sirve para reducir el Costo Total de Propiedad (TCO) y alargar la vida útil del sistema durante su mantenimiento evolutivo.",
          description:
            "Mide la capacidad del software para ser adaptado a nuevos requisitos o entornos sin introducir fallos no deseados.",
          keyPoints: [
            "Depende de la modularidad, documentación y bajas dependencias.",
            "Disminuye el tiempo requerido para solucionar bugs.",
            "Medida mediante métricas como la Complejidad Ciclomática.",
          ],
          example:
            "Agregar un nuevo método de pago en un sistema mantenible toma horas; en uno rígido toma semanas.",
        },
        {
          id: "escalabilidad",
          label: "Escalabilidad",
          category: "calidad",
          summary:
            "Capacidad de adaptarse a incrementos masivos en la carga de trabajo.",
          deQueTrata:
            "Trata de las estrategias para manejar más usuarios, transacciones o datos mediante la adición de recursos informáticos.",
          paraQueSirve:
            "Sirve para permitir el crecimiento del negocio sin que la plataforma colapse o se vuelva extremadamente lenta.",
          description:
            "Evalúa cómo responde el sistema al aumento de carga mediante Escalabilidad Horizontal (nodos) o Vertical (hardware).",
          keyPoints: [
            "Escalabilidad Horizontal (Scale Out): Añadir más servidores en cluster.",
            "Escalabilidad Vertical (Scale Up): Potenciar CPU/RAM de la máquina.",
            "Requiere diseños apátridas (stateless) e infraestructura elástica.",
          ],
          example:
            "Un sitio web de e-commerce que pasa automáticamente de 2 a 20 servidores durante el CyberMonday.",
        },
        {
          id: "disponibilidad",
          label: "Disponibilidad",
          category: "calidad",
          summary:
            "Porcentaje de tiempo que el sistema permanece operativo para los usuarios.",
          deQueTrata:
            "Trata del grado de permanencia en servicio del software, asegurando que esté accesible cuando el usuario lo requiera.",
          paraQueSirve:
            "Sirve para evitar pérdidas financieras reputacionales garantizando Acuerdos de Nivel de Servicio (SLAs de 99.9% o 99.99%).",
          description:
            "Probabilidad de que el sistema funcione correctamente en un momento dado, minimizando los tiempos de inactividad (downtime).",
          keyPoints: [
            "Expresada en 'nueves' (ej. 99.99% equivale a 52 min de parada al año).",
            "Requiere eliminar Puntos Únicos de Fallo (SPOF).",
            "Usa redundancia, balanceadores y conmutación por error (failover).",
          ],
          example:
            "Sistemas bancarios o médicos que deben operar 24/7/365 sin interrupciones.",
        },
        {
          id: "rendimiento",
          label: "Rendimiento",
          category: "calidad",
          summary:
            "Eficiencia en tiempos de respuesta y uso óptimo de recursos.",
          deQueTrata:
            "Trata de la velocidad con que el sistema responde a solicitudes (latencia) y la cantidad de peticiones que procesa por segundo (throughput).",
          paraQueSirve:
            "Sirve para ofrecer una experiencia de usuario fluida e instantánea y optimizar la factura de servidores en la nube.",
          description:
            "Mide el tiempo de ejecución y consumo de recursos bajo diferentes condiciones de carga de trabajo.",
          keyPoints: [
            "Latencia: Tiempo de respuesta en milisegundos.",
            "Throughput: Transacciones procesadas por segundo (TPS).",
            "Optimizado con memoria caché, índices en BD y algoritmos eficientes.",
          ],
          example:
            "Una búsqueda que devuelve resultados en menos de 50 milisegundos usando almacenamiento en memoria Redis.",
        },
      ],
    },
    {
      id: "uml",
      label: "UML Aplicado al Diseño",
      category: "uml",
      color: "#06b6d4",
      summary:
        "Modelado gráfico estandarizado para documentar y diseñar software orientados a objetos.",
      deQueTrata:
        "Lenguaje de notación visual unificado que permite representar estructuras, relaciones y comportamientos de un sistema de software.",
      paraQueSirve:
        "Sirve como medio universal de comunicación entre desarrolladores, diseñadores y clientes, facilitando el análisis previo a la codificación.",
      description:
        "Estándar de modelado administrado por el Object Management Group (OMG) para la especificación visual de sistemas.",
      keyPoints: [
        "Estándar internacional de modelado.",
        "Dividido en diagramas estructurales y de comportamiento.",
      ],
      children: [
        {
          id: "intro-uml",
          label: "Introducción a UML",
          category: "uml",
          summary:
            "Estándar visual universal para el modelado de software orientado a objetos.",
          deQueTrata:
            "Trata de las bases del Unified Modeling Language, sus tipos de diagramas y su papel en la ingeniería de software.",
          paraQueSirve:
            "Sirve para expresar arquitecturas complejas mediante símbolos simples y estandarizados que cualquier ingeniero comprende.",
          description:
            "UML proporciona un marco gráfico claro para documentar decisiones de diseño independientemente del lenguaje de programación.",
          keyPoints: [
            "Creado por Booch, Rumbaugh y Jacobson ('Los Tres Amigos').",
            "Independiente del lenguaje de programación (Java, C#, Python).",
            "Facilita la transición de requerimientos a clases.",
          ],
          example:
            "Diagramar en un pizarrón la arquitectura de un sistema para que un equipo multidisciplinario la entienda al instante.",
        },
        {
          id: "casos-uso",
          label: "Diagramas de Casos de Uso",
          category: "uml",
          summary:
            "Representación visual de los requerimientos funcionales y usuarios del sistema.",
          deQueTrata:
            "Trata de capturar las interacciones entre los actores (usuarios o sistemas externos) y los casos de uso (funcionalidades del sistema).",
          paraQueSirve:
            "Sirve para definir el alcance del proyecto y acordar con el cliente las funciones principales que debe realizar el sistema.",
          description:
            "Muestra la relación entre actores y casos de uso delimitando el límite del sistema sin entrar en detalles de código.",
          keyPoints: [
            "Elementos: Actores (figuras de palitos) y Casos de Uso (óvalos).",
            "Relaciones: `<<include>>` (obligatorio) y `<<extend>>` (opcional).",
            "Herramienta clave para la negociación de requerimientos.",
          ],
          example:
            "El actor 'Cliente' ejecuta 'Realizar Pedido', el cual requiere obligatoriamente `<<include>>` 'Validar Pago'.",
        },
        {
          id: "diagrama-clases",
          label: "Diagramas de Clases",
          category: "uml",
          summary:
            "Modelado estático de clases, atributos, métodos y sus conexiones.",
          deQueTrata:
            "Trata de la representación de la estructura estática del sistema mediante bloques que contienen clases, sus propiedades y funciones.",
          paraQueSirve:
            "Sirve como plano directo para construir el código orientado a objetos y definir la base de datos relacional.",
          description:
            "Columna vertebral del diseño OO. Muestra clases, modificadores de visibilidad (+, -, #) y relaciones entre ellas.",
          keyPoints: [
            "Caja de 3 partes: Nombre, Atributos y Métodos.",
            "Visibilidad: `+` Público, `-` Privado, `#` Protegido.",
            "Base directa para la generación de código e ingeniería inversa.",
          ],
          example:
            "Clase `Usuario` [-id: int, -email: string, +iniciarSesion(): bool].",
        },
        {
          id: "relaciones-uml",
          label: "Relaciones UML",
          category: "uml",
          summary:
            "Conexiones estructurales entre clases que definen jerarquía y dependencia.",
          deQueTrata:
            "Trata de la especificación técnica de cómo se vinculan las clases: Asociación, Agregación, Composición, Herencia y Dependencia.",
          paraQueSirve:
            "Sirve para definir con precisión la vida útil de los objetos en memoria, el nivel de acoplamiento y la jerarquía de clases.",
          description:
            "Definan la estructura sintáctica y semántica de interacción entre objetos en el diagrama de clases.",
          keyPoints: [
            "Asociación: Conexión simple ('conoce a').",
            "Agregación (rombo vacío): Todo/parte débil ('tiene un').",
            "Composición (rombo lleno): Todo/parte fuerte (la parte no subsiste sin el todo).",
            "Herencia (flecha hueca): Especialización ('es un').",
          ],
          example:
            "Composición: Una `Factura` posee `DetallesFactura` (si borras la factura, desaparecen los detalles).",
        },
        {
          id: "paquetes",
          label: "Paquetes (Packages)",
          category: "uml",
          summary:
            "Agrupación modular de clases y diagramas en subsistemas lógicos.",
          deQueTrata:
            "Trata de organizar elementos de diseño relacionados dentro de carpetas o espacios de nombres (namespaces).",
          paraQueSirve:
            "Sirve para gestionar la complejidad de proyectos grandes, estructurar arquitecturas por capas y evitar dependencias circulares.",
          description:
            "Mecanismo gráfico en forma de carpeta con pestaña para agrupar módulos y representar dependencias de alto nivel.",
          keyPoints: [
            "Representado como una carpeta rotulada.",
            "Gestiona espacios de nombres y visibilidad modular.",
            "Visualiza la arquitectura de capas de la aplicación.",
          ],
          example:
            "El paquete `com.sistema.controladores` depende del paquete `com.sistema.servicios`.",
        },
      ],
    },
    {
      id: "persistencia",
      label: "Persistencia de Datos",
      category: "persistencia",
      color: "#f59e0b",
      summary:
        "Almacenamiento permanente y gestión del estado de la información.",
      deQueTrata:
        "Mecanismos y patrones para guardar el estado de los objetos en memoria dentro de sistemas de almacenamiento permanente (BD).",
      paraQueSirve:
        "Sirve para garantizar que los datos de la aplicación permanezcan guardados de forma segura aunque el sistema se reinicie.",
      description:
        "Patrones y mecanismos para almacenar, recuperar y gestionar datos de forma permanente en la empresa.",
      keyPoints: [
        "Conserva la información en medios no volátiles.",
        "Separa la lógica de negocio del motor de base de datos.",
      ],
      children: [
        {
          id: "persistencia-datos",
          label: "Persistencia de Datos",
          category: "persistencia",
          summary:
            "Conservación permanente de información en memoria no volátil.",
          deQueTrata:
            "Trata de las técnicas para transferir datos de la memoria RAM del servidor a medios físicos (discos, BD relacionales o NoSQL).",
          paraQueSirve:
            "Sirve para dar continuidad al negocio, permitiendo guardar transacciones, usuarios y operaciones para uso posterior.",
          description:
            "Mecanismo técnico que garantiza que el estado de los objetos perdure más allá de la ejecución del proceso.",
          keyPoints: [
            "Evita la pérdida de datos al apagar el servidor.",
            "Gestiona operaciones CRUD (Crear, Leer, Actualizar, Borrar).",
            "Mantiene la consistencia de la información.",
          ],
          example:
            "Guardar una orden de compra en MySQL para que el cliente pueda ver su historial un año después.",
        },
        {
          id: "bd-empresariales",
          label: "Bases de Datos Empresariales",
          category: "persistencia",
          summary:
            "Motores de BD robustos diseñados para alta concurrencia y transacciones críticas.",
          deQueTrata:
            "Trata del uso de gestores de BD (PostgreSQL, Oracle, SQL Server, MongoDB) preparados para entornos de misión crítica.",
          paraQueSirve:
            "Sirve para garantizar transacciones ACID (Atomicidad, Consistencia, Aislamiento, Durabilidad) y procesar millones de consultas simultáneas.",
          description:
            "Sistemas de gestión de base de datos de grado empresarial con redundancia, seguridad avanzada y soporte transaccional.",
          keyPoints: [
            "Soporte estricto para propiedades ACID.",
            "Seguridad, respaldos en caliente y auditoría de datos.",
            "Replicación y escalado mediante clusters.",
          ],
          example:
            "PostgreSQL administrando millones de transacciones de tarjetas de crédito con aislamiento transaccional.",
        },
        {
          id: "orm",
          label: "ORM (Object-Relational Mapping)",
          category: "persistencia",
          summary:
            "Mapeo automático entre objetos de código y tablas relacionales SQL.",
          deQueTrata:
            "Trata de la traducción automática entre el modelo orientado a objetos (clases) y el modelo relacional de BD (tablas/filas).",
          paraQueSirve:
            "Sirve para eliminar la necesidad de escribir sentencias SQL manuales repetitivas y acelerar la codificación.",
          description:
            "Mecanismo que convierte datos entre sistemas de tipos incompatibles en lenguajes de programación orientados a objetos y BD relacionales.",
          keyPoints: [
            "Elimina el desfase de impedancia objeto-relacional.",
            "Genera SQL dinámico según las operaciones sobre objetos.",
            "Incremente la productividad del equipo de desarrollo.",
          ],
          example:
            "Convertir la fila SQL `users(id=1, name='Ana')` directamente en el objeto Java `new User(1, 'Ana')`.",
        },
        {
          id: "repository-pattern",
          label: "Patrón Repository",
          category: "persistencia",
          summary:
            "Abstracción que simula una colección en memoria para gestionar el acceso a datos.",
          deQueTrata:
            "Trata de desacoplar la lógica de negocio de los detalles concretos de la base de datos usando una interfaz con métodos de colección.",
          paraQueSirve:
            "Sirve para aislar la app del motor de datos; si cambias de SQL a MongoDB o a una API externa, la lógica de negocio permanece intacta.",
          description:
            "Patrón de diseño que media entre las capas de dominio y acceso a datos ofreciendo una interfaz clara como `save()` o `findById()`.",
          keyPoints: [
            "Proporciona operaciones de colección (`add`, `remove`, `get`).",
            "Facilita enormemente las pruebas unitarias usando Mocks.",
            "Aplica el principio de Inversión de Dependencias (DIP).",
          ],
          example:
            "`UserRepository.findActiveUsers()` oculta si los datos provienen de SQL, Redis o una API REST.",
        },
        {
          id: "jpa-hibernate",
          label: "JPA / Hibernate",
          category: "persistencia",
          summary:
            "Estándar de persistencia en Java (JPA) y su motor ORM líder (Hibernate).",
          deQueTrata:
            "Trata de la especificación estándar mediante anotaciones Java (`@Entity`, `@Table`) y el framework que ejecuta el SQL subyacente.",
          paraQueSirve:
            "Sirve para construir la capa de persistencia en aplicaciones Java empresariales de forma estandarizada y eficiente.",
          description:
            "JPA define el contrato estándar de persistencia en Java mientras que Hibernate ejecuta el mapeo, gestión de caché y consultas JPQL.",
          keyPoints: [
            "Anotaciones estándar declarativas.",
            "Consultas orientadas a objetos con JPQL/HQL.",
            "Gestión automática de relaciones de tabla y carga diferida (Lazy Loading).",
          ],
          example:
            "`@Entity public class Producto { @Id @GeneratedValue private Long id; }`",
        },
        {
          id: "diseno-acceso-datos",
          label: "Diseño de Acceso a Datos",
          category: "persistencia",
          summary:
            "Estrategias y patrones arquitectónicos para organizar las consultas a la base de datos.",
          deQueTrata:
            "Trata de la estructuración eficiente de llamadas a BD mediante patrones como DAO, CQRS, DTOs y pools de conexión.",
          paraQueSirve:
            "Sirve para optimizar la velocidad de acceso, prevenir cuellos de botella de red y evitar la saturación de conexiones a la base de datos.",
          description:
            "Abarca las decisiones de arquitectura de datos para optimizar el rendimiento y la mantenibilidad de la capa de persistencia.",
          keyPoints: [
            "Evita el problema de la consulta N+1 mediante Fetch Joins.",
            "Usa Pools de Conexiones (HikariCP) para reutilizar conexiones de red.",
            "Separa las entidades de BD de los DTOs expuestos a la API.",
          ],
          example:
            "Usar un pool HikariCP configurado con 20 conexiones reutilizables para atender 5,000 peticiones por minuto.",
        },
      ],
    },
    {
      id: "resiliencia",
      label: "Control de Errores y Resiliencia",
      category: "resiliencia",
      color: "#f43f5e",
      summary:
        "Estrategias para contener fallos, monitorear y garantizar la tolerancia a errores.",
      deQueTrata:
        "Prácticas de diseño para prever situaciones de fallo, contener los errores y permitir que el sistema se recupere automáticamente.",
      paraQueSirve:
        "Sirve para evitar que la falla de un solo componente cause una caída completa de la plataforma, protegiendo la continuidad del negocio.",
      description:
        "Estrategias para prever, mitigar, monitorear y recuperarse ante fallos operacionales inevitables.",
      keyPoints: [
        "Asegura la continuidad operativa ante fallos inevitables.",
        "Diseña asumiendo que cualquier componente técnico puede fallar.",
      ],
      children: [
        {
          id: "manejo-excepciones",
          label: "Manejo de Excepciones",
          category: "resiliencia",
          summary:
            "Captura y procesamiento controlado de errores en tiempo de ejecución.",
          deQueTrata:
            "Trata del uso de estructuras (`try-catch-finally`) para capturar anomalías operacionales (como caídas de red o datos nulos) sin detener la app.",
          paraQueSirve:
            "Sirve para evitar caídas repentinas de la aplicación y presentar mensajes amigables y seguros al usuario final.",
          description:
            "Técnica de programación para interceptar errores de tiempo de ejecución y llevar el sistema a un estado seguro.",
          keyPoints: [
            "Diferenciación entre Excepciones Comprobadas (Checked) y No Comprobadas (Unchecked).",
            "Evita silenciar excepciones vacías (`catch(Exception e){}`).",
            "Lanza excepciones personalizadas de negocio (`UsuarioNoEncontradoException`).",
          ],
          example:
            "Capturar una excepción de conexión a BD y mostrar al usuario: 'Servicio en mantenimiento, intente más tarde'.",
        },
        {
          id: "logging",
          label: "Logging (Registro de Eventos)",
          category: "resiliencia",
          summary:
            "Grabación cronológica de eventos e incidentes para auditoría y diagnóstico.",
          deQueTrata:
            "Trata del registro estructurado de eventos relevantes y errores del sistema clasificados por severidad (DEBUG, INFO, WARN, ERROR).",
          paraQueSirve:
            "Sirve para realizar diagnósticos post-mortem, investigar la causa raíz de fallos y auditar acciones de los usuarios.",
          description:
            "Práctica indispensable para emitir registros detallados sobre el comportamiento en ejecución de la aplicación.",
          keyPoints: [
            "Logging Estructurado (JSON) para fácil análisis automatizado.",
            "Inclusión de Correlation IDs para rastrear peticiones en microservicios.",
            "Protección de datos sensibles (nunca loguear contraseñas o tarjetas).",
          ],
          example:
            '`logger.error("Fallo transaccional en cliente {}. Causa: {}", idCliente, e.getMessage());`',
        },
        {
          id: "monitoreo",
          label: "Monitoreo y Observabilidad",
          category: "resiliencia",
          summary:
            "Supervisión continua de la salud, métricas y rendimiento del sistema.",
          deQueTrata:
            "Trata de la recolección activa de métricas (uso de CPU, latencia, errores 5xx) y trazas para conocer el estado interno de la plataforma.",
          paraQueSirve:
            "Sirve para recibir alertas automáticas cuando la infraestructura se degrada, solucionando problemas antes de que los noten los usuarios.",
          description:
            "Uso de herramientas (Prometheus, Grafana, Datadog) para auditar los 3 pilares de observabilidad: Métricas, Logs y Trazas.",
          keyPoints: [
            "Supervisión de métricas clave (Latencia, Tasa de Errores, Carga).",
            "Alertas automáticas vía Slack o PagerDuty.",
            "Dashboards visuales en tiempo real.",
          ],
          example:
            "Generar una alerta automática al equipo cuando el 5% de las peticiones a la API responden con error HTTP 500.",
        },
        {
          id: "resiliencia-patrones",
          label: "Resiliencia",
          category: "resiliencia",
          summary:
            "Capacidad del software para reaccionar y contener fallos sin colapsar por completo.",
          deQueTrata:
            "Trata de diseñar el software con patrones como Circuit Breaker, Retry con Backoff Exponencial y Bulkheads para sobrevivir a caídas de servicios externos.",
          paraQueSirve:
            "Sirve para lograr degradación elegante: si un servicio secundario falla, el resto de la aplicación sigue funcionando normalmente.",
          description:
            "Garantiza que los fallos locales no se propaguen en cascada destruyendo todo el ecosistema de aplicaciones.",
          keyPoints: [
            "Degradación Elegante (Graceful Degradation).",
            "Patrón Circuit Breaker (Corta peticiones si el destino está caído).",
            "Ingeniería de Caos para probar resistencia (Chaos Engineering).",
          ],
          example:
            "Si la API del clima no responde, el sistema muestra la última temperatura guardada en lugar de mostrar un error.",
        },
        {
          id: "tolerancia-fallos",
          label: "Tolerancia a Fallos",
          category: "resiliencia",
          summary:
            "Continuidad del servicio ante fallos catastróficos de hardware o red.",
          deQueTrata:
            "Trata de la inclusión de redundancia técnica (servidores duplicados, réplicas de BD) para absorber fallos físicos sin interrupción del servicio.",
          paraQueSirve:
            "Sirve para mantener sistemas de alta disponibilidad operando al 100% de forma transparente para los usuarios.",
          description:
            "Diseño que soporta el fallo físico de componentes clave redirigiendo automáticamente el tráfico a componentes sanos.",
          keyPoints: [
            "Redundancia Activa-Activa o Activa-Pasiva.",
            "Conmutación por error automática (Failover).",
            "Eliminación total de puntos únicos de fallo.",
          ],
          example:
            "Si el servidor principal en EE.UU. pierde energía, la red redirige todo el tráfico al servidor en Europa en milisegundos.",
        },
        {
          id: "recuperacion-errores",
          label: "Recuperación ante Errores",
          category: "resiliencia",
          summary:
            "Mecanismos para restaurar la normalidad y consistencia tras un desastre.",
          deQueTrata:
            "Trata de estrategias de restauración (backups, autorrecuperación en Kubernetes, transacciones compensatorias en Patrón Saga).",
          paraQueSirve:
            "Sirve para restaurar la integridad de los datos y volver a operar normalmente en el menor tiempo posible tras una caída grave.",
          description:
            "Procedimientos técnicos y arquitectónicos para devolver el sistema a un estado consistente tras un desastre.",
          keyPoints: [
            "Definición de RTO (Tiempo de Recuperación) y RPO (Pérdida de Datos Tolerable).",
            "Transacciones compensatorias para revertir operaciones en sistemas distribuidos.",
            "Reinicio automático de contenedores caídos.",
          ],
          example:
            "Patrón Saga: Si falla la reserva del hotel en un paquete de viajes, el sistema ejecuta una acción que cancela el vuelo automáticamente.",
        },
      ],
    },
    {
      id: "seguridad-aplicaciones",
      label: "Seguridad en Aplicaciones",
      category: "seguridad",
      color: "#ef4444",
      summary:
        "Conjunto de principios, técnicas y mecanismos para proteger aplicaciones frente a accesos no autorizados y ataques.",
      deQueTrata:
        "Trata de implementar controles que garanticen la confidencialidad, integridad y disponibilidad de la información mediante autenticación, autorización, gestión de sesiones y buenas prácticas de desarrollo seguro.",
      paraQueSirve:
        "Sirve para reducir vulnerabilidades, proteger la información de los usuarios y garantizar que solo personas autorizadas accedan a los recursos del sistema.",
      description:
        "La seguridad en aplicaciones constituye uno de los pilares fundamentales del desarrollo de software moderno, permitiendo construir sistemas confiables y resistentes frente a amenazas informáticas.",
      keyPoints: [
        "Protección de la información sensible.",
        "Control de acceso a usuarios y recursos.",
        "Prevención de ataques comunes en aplicaciones web.",
      ],
      children: [
        {
          id: "principios-seguridad",
          label: "Principios de Seguridad",
          category: "seguridad",
          summary:
            "Fundamentos sobre los cuales se construyen aplicaciones seguras.",
          deQueTrata:
            "Se basa en principios como confidencialidad, integridad, disponibilidad, autenticidad y no repudio para proteger los sistemas.",
          paraQueSirve:
            "Permite diseñar aplicaciones que minimicen riesgos y mantengan protegida la información.",
          description:
            "Estos principios orientan todas las decisiones relacionadas con la protección de datos y servicios.",
          keyPoints: [
            "Confidencialidad.",
            "Integridad.",
            "Disponibilidad.",
            "Autenticidad.",
          ],
          example:
            "Un sistema bancario cifra toda la información para evitar que terceros puedan leerla.",
        },
        {
          id: "autenticacion",
          label: "Autenticación",
          category: "seguridad",
          summary:
            "Proceso mediante el cual un usuario demuestra su identidad.",
          deQueTrata:
            "Consiste en verificar que un usuario realmente es quien afirma ser utilizando diferentes mecanismos de autenticación.",
          paraQueSirve:
            "Impide que personas no autorizadas ingresen a una aplicación.",
          description:
            "La autenticación puede realizarse mediante contraseñas, biometría, certificados digitales o autenticación multifactor.",
          keyPoints: [
            "Usuario y contraseña.",
            "MFA.",
            "Biometría.",
            "Certificados digitales.",
          ],
          example:
            "Ingresar al correo electrónico utilizando contraseña y un código enviado al teléfono.",
        },
        {
          id: "autorizacion",
          label: "Autorización",
          category: "seguridad",
          summary: "Define qué acciones puede realizar un usuario autenticado.",
          deQueTrata:
            "Después de autenticar al usuario, se validan sus permisos para acceder a recursos específicos.",
          paraQueSirve:
            "Garantiza que cada usuario solo pueda realizar las operaciones permitidas según su rol.",
          description:
            "La autorización implementa políticas de acceso basadas en roles o permisos específicos.",
          keyPoints: [
            "Roles.",
            "Permisos.",
            "Control de acceso.",
            "Principio del mínimo privilegio.",
          ],
          example: "Solo un administrador puede eliminar usuarios del sistema.",
        },
        {
          id: "gestion-sesiones",
          label: "Gestión de Sesiones",
          category: "seguridad",
          summary:
            "Administración del estado de autenticación durante el uso de la aplicación.",
          deQueTrata:
            "Controla la creación, mantenimiento y finalización de las sesiones de los usuarios.",
          paraQueSirve:
            "Reduce el riesgo de secuestro de sesiones y accesos indebidos.",
          description:
            "Una correcta gestión de sesiones mejora la seguridad manteniendo el equilibrio entre protección y experiencia de usuario.",
          keyPoints: [
            "Cookies seguras.",
            "Tiempo de expiración.",
            "Renovación de tokens.",
            "Logout seguro.",
          ],
          example:
            "Una aplicación bancaria cierra automáticamente la sesión después de 10 minutos de inactividad.",
        },
        {
          id: "jwt",
          label: "JWT (JSON Web Token)",
          category: "seguridad",
          summary:
            "Estándar para transmitir información autenticada entre cliente y servidor.",
          deQueTrata:
            "Utiliza tokens firmados digitalmente para validar la identidad del usuario sin almacenar sesiones en el servidor.",
          paraQueSirve:
            "Facilita la autenticación en APIs REST y arquitecturas de microservicios.",
          description:
            "JWT permite implementar autenticación stateless, mejorando la escalabilidad de las aplicaciones.",
          keyPoints: ["Header.", "Payload.", "Signature.", "Stateless."],
          example:
            "Después del inicio de sesión el servidor devuelve un JWT que el cliente envía en cada petición.",
        },
        {
          id: "owasp-top10",
          label: "OWASP Top 10",
          category: "seguridad",
          summary:
            "Listado de las vulnerabilidades más críticas en aplicaciones web.",
          deQueTrata:
            "Describe los riesgos de seguridad más comunes identificados por OWASP y las recomendaciones para mitigarlos.",
          paraQueSirve:
            "Ayuda a desarrollar aplicaciones más seguras evitando errores frecuentes.",
          description:
            "Es una referencia internacional utilizada durante auditorías y procesos de desarrollo seguro.",
          keyPoints: [
            "Broken Access Control.",
            "Injection.",
            "Cryptographic Failures.",
            "Security Misconfiguration.",
          ],
          example:
            "Validar todas las entradas del usuario evita ataques de SQL Injection.",
        },
      ],
    },
    {
      id: "estructuras-arquitectonicas",
      label: "Estructuras Arquitectónicas",
      category: "arquitectura",
      color: "#3b82f6",
      summary:
        "Organización y representación de la arquitectura de software desde diferentes perspectivas.",
      deQueTrata:
        "Describe cómo se estructura un sistema, quiénes participan en su diseño y cómo se documenta para facilitar su comprensión y evolución.",
      paraQueSirve:
        "Sirve para comunicar claramente la arquitectura entre todos los stakeholders y facilitar el mantenimiento del software.",
      description:
        "Las estructuras arquitectónicas permiten visualizar un sistema desde distintos puntos de vista para satisfacer las necesidades de negocio y técnicas.",
      keyPoints: [
        "Documentación clara.",
        "Participación de stakeholders.",
        "Diferentes vistas arquitectónicas.",
      ],
      children: [
        {
          id: "concepto-arquitectura",
          label: "Concepto de Arquitectura de Software",
          category: "arquitectura",
          summary: "Organización fundamental de un sistema.",
          deQueTrata:
            "Define los componentes, relaciones y principios que conforman un sistema de software.",
          paraQueSirve:
            "Permite construir soluciones mantenibles, escalables y de alta calidad.",
          description:
            "La arquitectura funciona como el plano de construcción de un sistema.",
          keyPoints: [
            "Componentes.",
            "Relaciones.",
            "Restricciones.",
            "Decisiones.",
          ],
          example:
            "Antes de construir un edificio se diseña un plano arquitectónico.",
        },
        {
          id: "stakeholders",
          label: "Stakeholders",
          category: "arquitectura",
          summary: "Personas interesadas en el desarrollo del sistema.",
          deQueTrata:
            "Incluye clientes, usuarios, desarrolladores, arquitectos y administradores.",
          paraQueSirve:
            "Permite identificar necesidades y expectativas desde diferentes perspectivas.",
          description:
            "Cada stakeholder tiene intereses específicos que deben considerarse durante el diseño arquitectónico.",
          keyPoints: [
            "Clientes.",
            "Usuarios.",
            "Arquitectos.",
            "Desarrolladores.",
          ],
          example:
            "El usuario busca facilidad de uso mientras que el administrador necesita monitoreo.",
        },
        {
          id: "puntos-vista",
          label: "Puntos de Vista Arquitectónicos",
          category: "arquitectura",
          summary: "Perspectivas para representar un sistema.",
          deQueTrata:
            "Cada vista describe el sistema enfocándose en un aspecto específico.",
          paraQueSirve:
            "Facilita la comunicación entre equipos técnicos y de negocio.",
          description:
            "Permiten representar el software desde la perspectiva lógica, física, de procesos y desarrollo.",
          keyPoints: [
            "Vista lógica.",
            "Vista física.",
            "Vista de desarrollo.",
            "Vista de procesos.",
          ],
          example:
            "El desarrollador analiza el código mientras infraestructura revisa servidores.",
        },
        {
          id: "documentacion-arquitectonica",
          label: "Documentación Arquitectónica",
          category: "arquitectura",
          summary: "Registro formal de las decisiones arquitectónicas.",
          deQueTrata:
            "Incluye diagramas, modelos, decisiones y estándares del sistema.",
          paraQueSirve:
            "Facilita el mantenimiento y la incorporación de nuevos desarrolladores.",
          description:
            "Una buena documentación evita depender únicamente del conocimiento del equipo.",
          keyPoints: [
            "Diagramas UML.",
            "ADRs.",
            "Casos de uso.",
            "Diagramas de despliegue.",
          ],
          example:
            "Un nuevo integrante entiende el proyecto revisando la documentación.",
        },
        {
          id: "vistas-logicas-fisicas",
          label: "Vistas Lógicas y Físicas",
          category: "arquitectura",
          summary: "Representación funcional y de infraestructura del sistema.",
          deQueTrata:
            "La vista lógica representa el comportamiento del software y la física dónde se ejecuta.",
          paraQueSirve:
            "Permite comprender tanto el diseño como el despliegue del sistema.",
          description:
            "Ambas vistas son esenciales para documentar arquitecturas modernas.",
          keyPoints: [
            "Vista lógica.",
            "Vista física.",
            "Servidores.",
            "Despliegue.",
          ],
          example:
            "La vista lógica muestra microservicios; la física indica los servidores donde están alojados.",
        },
      ],
    },
    {
      id: "estilos-arquitectonicos",
      label: "Estilos Arquitectónicos",
      category: "arquitectura",
      color: "#8b5cf6",
      summary:
        "Modelos de organización del software que definen cómo se estructuran y comunican los componentes de una aplicación.",
      deQueTrata:
        "Trata de los diferentes enfoques utilizados para diseñar sistemas de software, cada uno con ventajas, limitaciones y escenarios de uso específicos.",
      paraQueSirve:
        "Sirve para seleccionar la arquitectura más adecuada según los requisitos funcionales, el tamaño del proyecto y los atributos de calidad esperados.",
      description:
        "Los estilos arquitectónicos proporcionan patrones de organización que facilitan el desarrollo, mantenimiento, escalabilidad y evolución de los sistemas.",
      keyPoints: [
        "Cada estilo tiene ventajas y desventajas.",
        "La elección depende de las necesidades del proyecto.",
        "Influyen directamente en la mantenibilidad y escalabilidad.",
      ],
      children: [
        {
          id: "arquitectura-monolitica",
          label: "Arquitectura Monolítica",
          category: "arquitectura",
          summary:
            "Todos los módulos del sistema se desarrollan y despliegan como una única aplicación.",
          deQueTrata:
            "Consiste en construir toda la lógica del negocio, interfaz y acceso a datos dentro de un único proyecto ejecutable.",
          paraQueSirve:
            "Es adecuada para proyectos pequeños o medianos donde la complejidad aún es reducida.",
          description:
            "Aunque es sencilla de desarrollar inicialmente, su mantenimiento puede complicarse conforme el sistema crece.",
          keyPoints: [
            "Un solo proyecto.",
            "Despliegue único.",
            "Comunicación interna directa.",
            "Mayor dificultad para escalar módulos específicos.",
          ],
          example:
            "Una aplicación desarrollada completamente en Spring Boot donde clientes, productos y ventas pertenecen al mismo proyecto.",
        },
        {
          id: "cliente-servidor",
          label: "Cliente - Servidor",
          category: "arquitectura",
          summary:
            "Modelo donde los clientes solicitan servicios y un servidor responde a las peticiones.",
          deQueTrata:
            "Divide la aplicación entre un cliente encargado de la interfaz y un servidor responsable del procesamiento y almacenamiento de datos.",
          paraQueSirve:
            "Facilita la centralización de la información y el acceso desde múltiples dispositivos.",
          description:
            "Es uno de los modelos arquitectónicos más utilizados en aplicaciones web y empresariales.",
          keyPoints: [
            "Separación entre cliente y servidor.",
            "Comunicación mediante HTTP o TCP.",
            "Procesamiento centralizado.",
            "Acceso remoto.",
          ],
          example:
            "Un navegador web solicita información a un servidor que procesa la petición y devuelve una página HTML.",
        },
        {
          id: "arquitectura-capas",
          label: "Arquitectura en Capas",
          category: "arquitectura",
          summary:
            "Organiza la aplicación en niveles con responsabilidades claramente definidas.",
          deQueTrata:
            "Separa el sistema en capas como presentación, negocio y acceso a datos, evitando dependencias innecesarias.",
          paraQueSirve:
            "Facilita el mantenimiento, reutilización y pruebas del software.",
          description:
            "Cada capa interactúa únicamente con la capa inmediatamente inferior o superior, promoviendo un diseño organizado.",
          keyPoints: [
            "Capa de presentación.",
            "Capa de negocio.",
            "Capa de persistencia.",
            "Separación de responsabilidades.",
          ],
          example:
            "Una aplicación donde Angular representa la presentación, Spring Boot la lógica y PostgreSQL el almacenamiento.",
        },
        {
          id: "soa",
          label: "SOA (Service-Oriented Architecture)",
          category: "arquitectura",
          summary:
            "Arquitectura basada en servicios reutilizables que se comunican mediante protocolos estándar.",
          deQueTrata:
            "Divide las funcionalidades del negocio en servicios independientes que pueden ser consumidos por diferentes aplicaciones.",
          paraQueSirve:
            "Favorece la integración entre sistemas heterogéneos y la reutilización de servicios empresariales.",
          description:
            "SOA fue ampliamente utilizada en grandes organizaciones antes de la popularización de los microservicios.",
          keyPoints: [
            "Servicios reutilizables.",
            "Comunicación mediante SOAP o REST.",
            "Integración empresarial.",
            "Bajo acoplamiento.",
          ],
          example:
            "Un sistema bancario donde un servicio de autenticación es utilizado por múltiples aplicaciones corporativas.",
        },
        {
          id: "microservicios",
          label: "Microservicios",
          category: "arquitectura",
          summary:
            "Arquitectura que divide una aplicación en pequeños servicios independientes.",
          deQueTrata:
            "Cada servicio implementa una funcionalidad específica, posee su propia lógica de negocio y puede desplegarse de forma independiente.",
          paraQueSirve:
            "Permite desarrollar aplicaciones altamente escalables, resilientes y fáciles de mantener.",
          description:
            "Los microservicios facilitan que diferentes equipos trabajen simultáneamente sobre distintas partes del sistema.",
          keyPoints: [
            "Servicios independientes.",
            "Despliegue individual.",
            "Escalabilidad horizontal.",
            "Bases de datos independientes cuando es necesario.",
          ],
          example:
            "Netflix ejecuta cientos de microservicios independientes para gestionar usuarios, películas, recomendaciones y pagos.",
        },
      ],
    },
    {
      id: "decisiones-arquitectonicas",
      label: "Decisiones Arquitectónicas y Frameworks",
      category: "arquitectura",
      color: "#0ea5e9",
      summary:
        "Proceso de selección de soluciones arquitectónicas y herramientas para satisfacer los requisitos de un sistema.",
      deQueTrata:
        "Trata sobre cómo los arquitectos de software evalúan diferentes alternativas considerando atributos de calidad, costos, complejidad y tecnologías disponibles.",
      paraQueSirve:
        "Sirve para construir sistemas que respondan adecuadamente a las necesidades del negocio, manteniendo un equilibrio entre rendimiento, mantenibilidad y escalabilidad.",
      description:
        "Las decisiones arquitectónicas tienen un impacto directo en el éxito del proyecto, ya que determinan la estructura del sistema y las tecnologías que serán utilizadas durante su desarrollo.",
      keyPoints: [
        "Las decisiones afectan todo el ciclo de vida del software.",
        "Se evalúan múltiples alternativas antes de seleccionar una solución.",
        "Los frameworks aceleran el desarrollo mediante componentes reutilizables.",
      ],
      children: [
        {
          id: "decision-arquitectonica",
          label: "Decisiones Arquitectónicas",
          category: "arquitectura",
          summary:
            "Elección de la estructura y tecnologías que conformarán un sistema.",
          deQueTrata:
            "Consiste en analizar diferentes alternativas arquitectónicas considerando requisitos funcionales y no funcionales.",
          paraQueSirve:
            "Permite seleccionar la solución más adecuada para cumplir los objetivos del proyecto.",
          description:
            "Una decisión arquitectónica bien fundamentada facilita la evolución del sistema y reduce problemas futuros.",
          keyPoints: [
            "Análisis de alternativas.",
            "Evaluación de riesgos.",
            "Impacto a largo plazo.",
            "Documentación mediante ADR.",
          ],
          example:
            "Elegir Microservicios en lugar de una arquitectura Monolítica debido a necesidades de escalabilidad.",
        },
        {
          id: "trade-offs",
          label: "Trade-offs",
          category: "arquitectura",
          summary: "Compromisos entre diferentes atributos de calidad.",
          deQueTrata:
            "Consiste en aceptar ventajas y desventajas al tomar decisiones arquitectónicas, ya que mejorar un atributo puede afectar otro.",
          paraQueSirve:
            "Ayuda a encontrar el equilibrio adecuado entre costo, rendimiento, seguridad y mantenibilidad.",
          description:
            "No existe una arquitectura perfecta; cada decisión implica beneficios y limitaciones.",
          keyPoints: [
            "Equilibrio entre atributos de calidad.",
            "Análisis costo-beneficio.",
            "Evaluación de impacto.",
            "Decisiones justificadas.",
          ],
          example:
            "Los microservicios mejoran la escalabilidad, pero aumentan la complejidad de despliegue.",
        },
        {
          id: "factores-calidad",
          label: "Factores de Calidad",
          category: "arquitectura",
          summary: "Características que determinan la calidad de un sistema.",
          deQueTrata:
            "Incluye atributos como rendimiento, disponibilidad, seguridad, mantenibilidad y escalabilidad.",
          paraQueSirve:
            "Permite evaluar si la arquitectura satisface las expectativas del negocio y de los usuarios.",
          description:
            "Los factores de calidad sirven como criterios para comparar distintas soluciones arquitectónicas.",
          keyPoints: [
            "Rendimiento.",
            "Disponibilidad.",
            "Escalabilidad.",
            "Seguridad.",
            "Mantenibilidad.",
          ],
          example:
            "Una plataforma bancaria prioriza la disponibilidad y la seguridad sobre la velocidad de desarrollo.",
        },
        {
          id: "frameworks-desarrollo",
          label: "Frameworks de Desarrollo",
          category: "frameworks",
          summary:
            "Conjunto de herramientas y bibliotecas que facilitan el desarrollo de aplicaciones.",
          deQueTrata:
            "Proporcionan estructuras predefinidas, buenas prácticas y funcionalidades reutilizables para acelerar el desarrollo.",
          paraQueSirve:
            "Reduce el tiempo de implementación y mejora la calidad del código.",
          description:
            "Los frameworks permiten enfocarse en la lógica del negocio en lugar de desarrollar funcionalidades comunes desde cero.",
          keyPoints: [
            "Reutilización de código.",
            "Productividad.",
            "Buenas prácticas.",
            "Comunidad y soporte.",
          ],
          example:
            "Spring Boot permite crear aplicaciones empresariales sin configurar manualmente todos los componentes.",
        },
        {
          id: "spring-boot",
          label: "Spring Boot",
          category: "frameworks",
          summary:
            "Framework de Java para desarrollar aplicaciones empresariales rápidamente.",
          deQueTrata:
            "Simplifica el desarrollo de aplicaciones Java mediante configuración automática y un amplio ecosistema de herramientas.",
          paraQueSirve:
            "Permite desarrollar APIs REST, microservicios y aplicaciones empresariales de forma eficiente.",
          description:
            "Es uno de los frameworks más utilizados para construir aplicaciones backend en Java.",
          keyPoints: [
            "Configuración automática.",
            "Inyección de dependencias.",
            "Spring MVC.",
            "Spring Data.",
            "Spring Security.",
          ],
          example:
            "Una API REST para gestionar productos desarrollada utilizando Spring Boot y PostgreSQL.",
        },
        {
          id: "flask",
          label: "Flask",
          category: "frameworks",
          summary:
            "Framework ligero para desarrollar aplicaciones web en Python.",
          deQueTrata:
            "Proporciona una estructura mínima que permite crear aplicaciones web de manera sencilla y flexible.",
          paraQueSirve:
            "Es ideal para APIs pequeñas, prototipos y proyectos donde se requiere rapidez de desarrollo.",
          description:
            "Flask destaca por su simplicidad y facilidad para integrar extensiones según las necesidades del proyecto.",
          keyPoints: [
            "Minimalista.",
            "Flexible.",
            "Fácil aprendizaje.",
            "Ideal para APIs REST.",
          ],
          example: "Una API que procesa imágenes utilizando Flask y Python.",
        },
        {
          id: "django",
          label: "Django",
          category: "frameworks",
          summary:
            "Framework de alto nivel para desarrollar aplicaciones web completas en Python.",
          deQueTrata:
            "Incluye herramientas integradas como ORM, autenticación, panel administrativo y sistema de plantillas.",
          paraQueSirve:
            "Permite desarrollar aplicaciones robustas siguiendo el principio 'Batteries Included'.",
          description:
            "Django prioriza la productividad, la seguridad y el desarrollo rápido de aplicaciones empresariales.",
          keyPoints: [
            "ORM integrado.",
            "Panel de administración.",
            "Sistema de autenticación.",
            "Protección contra ataques comunes.",
          ],
          example:
            "Un sistema académico donde administradores gestionan estudiantes y docentes mediante el panel administrativo de Django.",
        },
      ],
    },
    {
      id: "atributos-calidad",
      label: "Atributos de Calidad",
      category: "calidad",
      color: "#10b981",
      summary:
        "Características que determinan qué tan bien un sistema satisface las necesidades de los usuarios y del negocio.",
      deQueTrata:
        "Trata de los atributos no funcionales que permiten evaluar la calidad de un sistema de software, como el rendimiento, la seguridad, la disponibilidad y la facilidad de mantenimiento.",
      paraQueSirve:
        "Sirve para diseñar aplicaciones que además de funcionar correctamente, sean eficientes, seguras, fáciles de usar y de mantener.",
      description:
        "Los atributos de calidad son criterios fundamentales durante el diseño arquitectónico, ya que influyen directamente en la experiencia del usuario y en el éxito del sistema.",
      keyPoints: [
        "Representan requisitos no funcionales.",
        "Influyen en las decisiones arquitectónicas.",
        "Permiten evaluar la calidad del software.",
      ],
      children: [
        {
          id: "rendimiento",
          label: "Rendimiento",
          category: "calidad",
          summary:
            "Capacidad del sistema para responder rápidamente y utilizar eficientemente los recursos.",
          deQueTrata:
            "Evalúa tiempos de respuesta, uso de memoria, CPU y capacidad de procesamiento.",
          paraQueSirve:
            "Permite ofrecer una buena experiencia al usuario incluso bajo cargas elevadas.",
          description:
            "Un buen rendimiento garantiza que la aplicación responda de forma rápida y eficiente.",
          keyPoints: [
            "Tiempo de respuesta.",
            "Uso eficiente de recursos.",
            "Optimización.",
            "Baja latencia.",
          ],
          example:
            "Una tienda en línea carga el catálogo en menos de dos segundos incluso durante promociones.",
        },
        {
          id: "escalabilidad",
          label: "Escalabilidad",
          category: "calidad",
          summary:
            "Capacidad del sistema para soportar un aumento en la carga de trabajo.",
          deQueTrata:
            "Permite que una aplicación continúe funcionando correctamente cuando aumenta el número de usuarios o transacciones.",
          paraQueSirve:
            "Facilita el crecimiento del sistema sin afectar el rendimiento.",
          description:
            "La escalabilidad puede lograrse aumentando recursos del servidor o agregando nuevas instancias.",
          keyPoints: [
            "Escalabilidad vertical.",
            "Escalabilidad horizontal.",
            "Balanceo de carga.",
            "Elasticidad.",
          ],
          example:
            "Netflix agrega nuevos servidores automáticamente cuando aumenta la cantidad de usuarios conectados.",
        },
        {
          id: "disponibilidad",
          label: "Disponibilidad",
          category: "calidad",
          summary:
            "Capacidad del sistema para permanecer operativo la mayor parte del tiempo.",
          deQueTrata:
            "Busca minimizar interrupciones mediante redundancia, monitoreo y recuperación automática.",
          paraQueSirve:
            "Garantiza que los usuarios puedan acceder al sistema cuando lo necesiten.",
          description:
            "La alta disponibilidad es fundamental en aplicaciones críticas como bancos, hospitales y plataformas de comercio electrónico.",
          keyPoints: [
            "Alta disponibilidad (High Availability).",
            "Redundancia.",
            "Failover.",
            "Monitoreo continuo.",
          ],
          example:
            "Amazon mantiene varias copias de sus servicios para evitar interrupciones ante fallos.",
        },
        {
          id: "mantenibilidad",
          label: "Mantenibilidad",
          category: "calidad",
          summary: "Facilidad para modificar, corregir o ampliar un sistema.",
          deQueTrata:
            "Evalúa qué tan sencillo resulta realizar cambios en el código sin afectar el funcionamiento general.",
          paraQueSirve:
            "Reduce costos de mantenimiento y facilita la evolución del software.",
          description:
            "Un sistema mantenible posee código limpio, modular y correctamente documentado.",
          keyPoints: [
            "Código limpio.",
            "Modularidad.",
            "Documentación.",
            "Baja complejidad.",
          ],
          example:
            "Agregar un nuevo módulo de pagos requiere modificar únicamente un componente del sistema.",
        },
        {
          id: "seguridad-calidad",
          label: "Seguridad",
          category: "calidad",
          summary:
            "Capacidad del sistema para proteger información y recursos frente a amenazas.",
          deQueTrata:
            "Incluye mecanismos de autenticación, autorización, cifrado y protección contra vulnerabilidades.",
          paraQueSirve:
            "Garantiza la confidencialidad, integridad y disponibilidad de la información.",
          description:
            "La seguridad es uno de los atributos de calidad más importantes en aplicaciones modernas.",
          keyPoints: [
            "Autenticación.",
            "Autorización.",
            "Cifrado.",
            "Protección de datos.",
          ],
          example:
            "Una aplicación bancaria utiliza autenticación multifactor y conexiones HTTPS para proteger las cuentas de los usuarios.",
        },
        {
          id: "usabilidad",
          label: "Usabilidad",
          category: "calidad",
          summary:
            "Facilidad con la que los usuarios pueden aprender y utilizar un sistema.",
          deQueTrata:
            "Evalúa aspectos relacionados con la experiencia del usuario, accesibilidad y facilidad de navegación.",
          paraQueSirve:
            "Permite que los usuarios completen sus tareas de manera rápida y sin dificultades.",
          description:
            "Una buena usabilidad mejora la satisfacción del usuario y reduce errores durante el uso de la aplicación.",
          keyPoints: [
            "Facilidad de aprendizaje.",
            "Accesibilidad.",
            "Experiencia de usuario.",
            "Interfaces intuitivas.",
          ],
          example:
            "Una aplicación móvil permite realizar una compra en menos de tres pasos gracias a una interfaz sencilla.",
        },
      ],
    },
    {
      id: "diseno-orientado-objetos",
      label: "Diseño Orientado a Objetos",
      category: "diseno",
      color: "#f59e0b",
      summary:
        "Paradigma de diseño basado en objetos que encapsulan datos y comportamientos para desarrollar software mantenible y reutilizable.",
      deQueTrata:
        "Trata de aplicar principios y buenas prácticas para construir aplicaciones con código organizado, reutilizable, fácil de mantener y adaptable a cambios futuros.",
      paraQueSirve:
        "Sirve para reducir la complejidad del software, mejorar la reutilización del código y facilitar el mantenimiento de las aplicaciones.",
      description:
        "El diseño orientado a objetos organiza el software mediante clases y objetos que representan entidades del mundo real, promoviendo la modularidad y la separación de responsabilidades.",
      keyPoints: [
        "Favorece la reutilización del código.",
        "Facilita el mantenimiento del software.",
        "Promueve la separación de responsabilidades.",
      ],
      children: [
        {
          id: "principios-solid",
          label: "Principios SOLID",
          category: "diseno",
          summary:
            "Cinco principios fundamentales para desarrollar software orientado a objetos de alta calidad.",
          deQueTrata:
            "Define un conjunto de reglas que ayudan a crear aplicaciones flexibles, desacopladas y fáciles de mantener.",
          paraQueSirve:
            "Permite reducir el acoplamiento entre componentes y facilita la evolución del sistema.",
          description:
            "Los principios SOLID representan una guía para construir software limpio y preparado para cambios futuros.",
          keyPoints: [
            "Single Responsibility Principle (SRP).",
            "Open/Closed Principle (OCP).",
            "Liskov Substitution Principle (LSP).",
            "Interface Segregation Principle (ISP).",
            "Dependency Inversion Principle (DIP).",
          ],
          example:
            "Cada clase tiene una única responsabilidad, evitando concentrar múltiples funciones dentro del mismo componente.",
        },
        {
          id: "clean-code",
          label: "Clean Code",
          category: "diseno",
          summary:
            "Conjunto de prácticas para escribir código claro, legible y fácil de mantener.",
          deQueTrata:
            "Promueve escribir código sencillo de entender mediante nombres descriptivos, funciones pequeñas y una estructura organizada.",
          paraQueSirve:
            "Facilita el mantenimiento, reduce errores y mejora la colaboración entre desarrolladores.",
          description:
            "El código limpio permite que cualquier miembro del equipo pueda comprender rápidamente el funcionamiento de una aplicación.",
          keyPoints: [
            "Nombres descriptivos.",
            "Funciones pequeñas.",
            "Evitar código duplicado.",
            "Comentarios solo cuando sean necesarios.",
            "Código fácil de leer.",
          ],
          example:
            "Utilizar el método calcularTotalVenta() resulta mucho más claro que utilizar calc().",
        },
        {
          id: "refactorizacion",
          label: "Refactorización",
          category: "diseno",
          summary:
            "Proceso de mejorar la estructura interna del código sin modificar su comportamiento.",
          deQueTrata:
            "Consiste en reorganizar, simplificar y optimizar el código existente para hacerlo más mantenible.",
          paraQueSirve:
            "Reduce la deuda técnica y facilita la incorporación de nuevas funcionalidades.",
          description:
            "La refactorización mejora la calidad del software manteniendo exactamente el mismo resultado funcional.",
          keyPoints: [
            "Eliminar duplicación.",
            "Reducir complejidad.",
            "Mejorar legibilidad.",
            "Mantener comportamiento funcional.",
          ],
          example:
            "Extraer un bloque repetido de código en un método reutilizable sin cambiar el resultado del programa.",
        },
        {
          id: "buenas-practicas-diseno",
          label: "Buenas Prácticas de Diseño",
          category: "diseno",
          summary: "Recomendaciones para construir software de alta calidad.",
          deQueTrata:
            "Incluye técnicas que favorecen la modularidad, reutilización, mantenibilidad y escalabilidad del software.",
          paraQueSirve:
            "Permite desarrollar aplicaciones más robustas, fáciles de probar y menos propensas a errores.",
          description:
            "Aplicar buenas prácticas desde el inicio reduce costos de mantenimiento y mejora la calidad del producto final.",
          keyPoints: [
            "Alta cohesión.",
            "Bajo acoplamiento.",
            "Separación de responsabilidades.",
            "Principio DRY (Don't Repeat Yourself).",
            "Principio KISS (Keep It Simple, Stupid).",
          ],
          example:
            "Separar la lógica de negocio del acceso a datos para facilitar futuras modificaciones.",
        },
      ],
    },
    {
      id: "patrones-diseno",
      label: "Patrones de Diseño",
      category: "diseno",
      color: "#ec4899",
      summary:
        "Soluciones reutilizables a problemas comunes que aparecen durante el diseño de software orientado a objetos.",
      deQueTrata:
        "Trata de patrones ampliamente utilizados para organizar el código, mejorar la reutilización y facilitar el mantenimiento de las aplicaciones.",
      paraQueSirve:
        "Sirve para resolver problemas de diseño utilizando soluciones probadas que reducen el acoplamiento y mejoran la flexibilidad del software.",
      description:
        "Los patrones de diseño no son código listo para usar, sino guías que ayudan a estructurar aplicaciones más robustas, mantenibles y fáciles de extender.",
      keyPoints: [
        "Promueven la reutilización de soluciones.",
        "Reducen el acoplamiento entre componentes.",
        "Facilitan el mantenimiento y evolución del software.",
      ],
      children: [
        {
          id: "singleton",
          label: "Singleton",
          category: "diseno",
          summary:
            "Patrón que garantiza la existencia de una única instancia de una clase.",
          deQueTrata:
            "Restringe la creación de objetos para que solo exista una instancia compartida durante toda la ejecución de la aplicación.",
          paraQueSirve:
            "Sirve para administrar recursos únicos como configuraciones, registros o conexiones compartidas.",
          description:
            "El patrón Singleton controla la creación de objetos mediante un constructor privado y un punto de acceso global.",
          keyPoints: [
            "Una única instancia.",
            "Constructor privado.",
            "Acceso global.",
            "Control centralizado.",
          ],
          example:
            "Una clase Configuracion que almacena la configuración de toda la aplicación y es utilizada por todos los módulos.",
        },
        {
          id: "factory-method",
          label: "Factory Method",
          category: "diseno",
          summary:
            "Patrón que delega la creación de objetos a una fábrica especializada.",
          deQueTrata:
            "Permite crear objetos sin especificar directamente la clase concreta que será instanciada.",
          paraQueSirve:
            "Facilita la incorporación de nuevos tipos de objetos sin modificar el código existente.",
          description:
            "El patrón Factory Method desacopla la lógica de creación de objetos de la lógica de negocio.",
          keyPoints: [
            "Encapsula la creación de objetos.",
            "Reduce dependencias.",
            "Facilita la extensión del sistema.",
            "Cumple el principio Open/Closed.",
          ],
          example:
            "Una fábrica crea diferentes tipos de vehículos (Auto, Moto o Camión) según el tipo solicitado por el usuario.",
        },
        {
          id: "strategy",
          label: "Strategy",
          category: "diseno",
          summary:
            "Patrón que permite intercambiar algoritmos durante la ejecución.",
          deQueTrata:
            "Encapsula diferentes algoritmos dentro de clases independientes que pueden seleccionarse dinámicamente.",
          paraQueSirve:
            "Permite cambiar el comportamiento de una aplicación sin modificar su estructura principal.",
          description:
            "Strategy elimina grandes estructuras condicionales sustituyéndolas por objetos especializados.",
          keyPoints: [
            "Algoritmos intercambiables.",
            "Bajo acoplamiento.",
            "Mayor flexibilidad.",
            "Fácil mantenimiento.",
          ],
          example:
            "Una tienda en línea permite elegir entre pago con tarjeta, PayPal o transferencia bancaria utilizando diferentes estrategias.",
        },
        {
          id: "observer",
          label: "Observer",
          category: "diseno",
          summary:
            "Patrón que notifica automáticamente cambios a múltiples objetos dependientes.",
          deQueTrata:
            "Establece una relación uno a muchos donde varios observadores reciben notificaciones cuando cambia el estado de un objeto principal.",
          paraQueSirve:
            "Permite mantener sincronizados diferentes componentes sin crear dependencias fuertes entre ellos.",
          description:
            "Observer es ampliamente utilizado en interfaces gráficas, sistemas de eventos y aplicaciones reactivas.",
          keyPoints: [
            "Relación uno a muchos.",
            "Notificaciones automáticas.",
            "Desacoplamiento.",
            "Actualización en tiempo real.",
          ],
          example:
            "Cuando cambia el precio de una acción en la bolsa, todos los inversionistas suscritos reciben la actualización automáticamente.",
        },
      ],
    },
    {
      id: "diseno-basado-componentes",
      label: "Diseño Basado en Componentes",
      category: "diseno",
      color: "#14b8a6",
      summary:
        "Enfoque de diseño que construye sistemas mediante componentes independientes, reutilizables y con responsabilidades bien definidas.",
      deQueTrata:
        "Trata de dividir una aplicación en componentes independientes que encapsulan funcionalidades específicas y se comunican mediante interfaces claramente definidas.",
      paraQueSirve:
        "Sirve para facilitar la reutilización, mantenimiento, evolución y escalabilidad de los sistemas de software.",
      description:
        "El diseño basado en componentes permite construir aplicaciones a partir de piezas independientes que pueden desarrollarse, probarse y reemplazarse sin afectar todo el sistema.",
      keyPoints: [
        "Promueve la modularidad del software.",
        "Facilita la reutilización de funcionalidades.",
        "Reduce el acoplamiento entre componentes.",
        "Define contratos claros entre módulos.",
      ],
      children: [
        {
          id: "componentes-software",
          label: "Componentes de Software",
          category: "diseno",
          summary:
            "Unidades independientes de software que encapsulan una funcionalidad específica.",
          deQueTrata:
            "Un componente agrupa código, lógica y recursos relacionados con una responsabilidad determinada y expone una interfaz para comunicarse con otros componentes.",
          paraQueSirve:
            "Sirve para dividir sistemas complejos en partes más pequeñas, independientes y fáciles de administrar.",
          description:
            "Los componentes permiten organizar una aplicación de manera modular, facilitando su desarrollo, pruebas y mantenimiento.",
          keyPoints: [
            "Encapsulación de funcionalidades.",
            "Responsabilidades bien definidas.",
            "Interfaces de comunicación.",
            "Independencia entre componentes.",
          ],
          example:
            "En una tienda en línea pueden existir componentes independientes para usuarios, productos, carrito de compras y pagos.",
        },
        {
          id: "reutilizacion-componentes",
          label: "Reutilización de Componentes",
          category: "diseno",
          summary:
            "Uso de componentes existentes en diferentes partes o aplicaciones.",
          deQueTrata:
            "Consiste en diseñar componentes suficientemente independientes para poder utilizarlos nuevamente sin tener que desarrollar la misma funcionalidad desde cero.",
          paraQueSirve:
            "Reduce el tiempo de desarrollo, evita duplicación de código y mejora la productividad.",
          description:
            "La reutilización permite aprovechar componentes previamente desarrollados y probados en nuevos sistemas o funcionalidades.",
          keyPoints: [
            "Reduce duplicación.",
            "Aumenta la productividad.",
            "Disminuye el tiempo de desarrollo.",
            "Favorece la estandarización.",
          ],
          example:
            "Un componente de autenticación desarrollado para una aplicación puede reutilizarse en otros sistemas de la misma organización.",
        },
        {
          id: "interfaces-contratos",
          label: "Interfaces y Contratos",
          category: "diseno",
          summary:
            "Definiciones que establecen cómo los componentes pueden comunicarse entre sí.",
          deQueTrata:
            "Las interfaces especifican las operaciones disponibles y los contratos establecen las condiciones que deben cumplirse al utilizarlas.",
          paraQueSirve:
            "Sirve para reducir dependencias entre componentes y garantizar una comunicación predecible.",
          description:
            "Los contratos permiten que un componente conozca qué puede solicitar a otro sin necesidad de conocer cómo está implementado internamente.",
          keyPoints: [
            "Define operaciones disponibles.",
            "Oculta detalles de implementación.",
            "Reduce el acoplamiento.",
            "Facilita pruebas y sustitución de componentes.",
          ],
          example:
            "Una interfaz RepositorioUsuario puede definir buscarPorId(), mientras que la implementación puede utilizar PostgreSQL, MongoDB u otra base de datos.",
        },
      ],
    },
    {
      id: "arquitectura-hexagonal",
      label: "Arquitectura Hexagonal",
      category: "arquitectura",
      color: "#6366f1",
      summary:
        "Estilo arquitectónico que separa la lógica de negocio de las tecnologías externas mediante puertos y adaptadores.",
      deQueTrata:
        "Trata de aislar el dominio y las reglas de negocio de elementos externos como bases de datos, APIs, frameworks, interfaces de usuario y servicios de terceros.",
      paraQueSirve:
        "Sirve para construir sistemas desacoplados, fáciles de probar y capaces de cambiar sus tecnologías externas sin modificar la lógica principal del negocio.",
      description:
        "La Arquitectura Hexagonal, también conocida como Ports and Adapters, coloca el dominio en el centro y utiliza puertos y adaptadores para comunicarse con el exterior.",
      keyPoints: [
        "El dominio permanece independiente de la infraestructura.",
        "Los puertos definen contratos de comunicación.",
        "Los adaptadores conectan el sistema con tecnologías externas.",
        "Facilita las pruebas unitarias y la sustitución de tecnologías.",
      ],
      children: [
        {
          id: "puertos-adaptadores",
          label: "Puertos y Adaptadores",
          category: "arquitectura",
          summary:
            "Mecanismo que permite conectar el núcleo de negocio con sistemas externos.",
          deQueTrata:
            "Los puertos representan contratos que definen cómo interactúa el dominio con el exterior, mientras que los adaptadores implementan esos contratos.",
          paraQueSirve:
            "Sirve para evitar que la lógica de negocio dependa directamente de bases de datos, frameworks o servicios externos.",
          description:
            "Los puertos permiten definir qué necesita el dominio y los adaptadores se encargan de conectar esas necesidades con tecnologías concretas.",
          keyPoints: [
            "Puertos de entrada.",
            "Puertos de salida.",
            "Adaptadores de entrada.",
            "Adaptadores de salida.",
            "Inversión de dependencias.",
          ],
          example:
            "Un puerto de salida define guardarUsuario(), mientras un adaptador implementa esa operación utilizando PostgreSQL.",
        },
        {
          id: "casos-uso",
          label: "Casos de Uso",
          category: "arquitectura",
          summary:
            "Representan las acciones y reglas que el sistema debe ejecutar para cumplir una necesidad del negocio.",
          deQueTrata:
            "Los casos de uso coordinan las operaciones necesarias para ejecutar una funcionalidad específica sin depender directamente de la infraestructura.",
          paraQueSirve:
            "Sirve para organizar la lógica de aplicación y mantener separadas las reglas del negocio de los detalles tecnológicos.",
          description:
            "Un caso de uso recibe una solicitud, ejecuta las reglas correspondientes y utiliza los puertos necesarios para completar la operación.",
          keyPoints: [
            "Representan acciones del sistema.",
            "Coordinan reglas de negocio.",
            "No dependen directamente de frameworks.",
            "Facilitan las pruebas.",
          ],
          example:
            "El caso de uso RegistrarUsuario valida los datos, crea el usuario y utiliza un puerto para almacenarlo.",
        },
        {
          id: "dominio",
          label: "Dominio",
          category: "arquitectura",
          summary:
            "Núcleo del sistema donde se encuentran las reglas y conceptos principales del negocio.",
          deQueTrata:
            "Contiene las entidades, objetos de valor, reglas y comportamientos que representan el problema que el software debe resolver.",
          paraQueSirve:
            "Sirve para mantener las reglas de negocio protegidas de cambios en bases de datos, frameworks o interfaces.",
          description:
            "El dominio es la parte más importante de la arquitectura hexagonal y debe mantenerse independiente de la infraestructura.",
          keyPoints: [
            "Entidades.",
            "Objetos de valor.",
            "Reglas de negocio.",
            "Independencia tecnológica.",
          ],
          example:
            "En un sistema de ventas, el dominio puede contener la entidad Producto y la regla que determina si un descuento puede aplicarse.",
        },
        {
          id: "separacion-responsabilidades",
          label: "Separación de Responsabilidades",
          category: "arquitectura",
          summary:
            "Distribución de responsabilidades entre diferentes partes del sistema.",
          deQueTrata:
            "Cada componente debe encargarse de una responsabilidad específica evitando mezclar reglas de negocio, infraestructura y presentación.",
          paraQueSirve:
            "Facilita el mantenimiento, las pruebas y la evolución del sistema.",
          description:
            "La separación de responsabilidades reduce el acoplamiento y permite modificar una parte del sistema sin afectar innecesariamente las demás.",
          keyPoints: [
            "Alta cohesión.",
            "Bajo acoplamiento.",
            "Responsabilidades claramente definidas.",
            "Facilita las pruebas y el mantenimiento.",
          ],
          example:
            "La lógica para guardar información pertenece a infraestructura, mientras que la regla para determinar si un usuario puede registrarse pertenece al dominio.",
        },
      ],
    },
    {
      id: "integracion-conceptos",
      label: "Integración de Conceptos",
      category: "integracion",
      color: "#f97316",
      summary:
        "Integración de diferentes conceptos de diseño, arquitectura y calidad para construir sistemas de software completos.",
      deQueTrata:
        "Trata de combinar modelos, principios, patrones, arquitectura y mecanismos de persistencia para diseñar soluciones de software coherentes y mantenibles.",
      paraQueSirve:
        "Sirve para comprender cómo los diferentes conceptos trabajan juntos durante el diseño y desarrollo de una aplicación.",
      description:
        "El desarrollo de software requiere combinar múltiples conocimientos. UML permite modelar, la persistencia permite almacenar información, la arquitectura organiza el sistema, los atributos de calidad establecen objetivos y SOLID y los patrones ayudan a construir un diseño mantenible.",
      keyPoints: [
        "Integra arquitectura, diseño y calidad.",
        "Permite conectar conceptos teóricos con soluciones prácticas.",
        "Facilita el diseño de sistemas completos.",
        "Ayuda a tomar decisiones técnicas coherentes.",
      ],
      children: [
        {
          id: "uml",
          label: "UML",
          category: "integracion",
          summary:
            "Lenguaje estándar para modelar y representar sistemas de software.",
          deQueTrata:
            "UML (Unified Modeling Language) permite representar visualmente la estructura, comportamiento e interacción de los componentes de un sistema.",
          paraQueSirve:
            "Sirve para analizar, diseñar, documentar y comunicar soluciones de software antes y durante el desarrollo.",
          description:
            "UML proporciona diferentes tipos de diagramas que permiten representar un sistema desde diferentes perspectivas.",
          keyPoints: [
            "Diagramas de casos de uso.",
            "Diagramas de clases.",
            "Diagramas de secuencia.",
            "Diagramas de componentes.",
            "Diagramas de despliegue.",
          ],
          example:
            "Antes de desarrollar una aplicación bancaria se utiliza un diagrama de casos de uso para representar las operaciones de clientes y administradores.",
        },
        {
          id: "persistencia",
          label: "Persistencia",
          category: "integracion",
          summary:
            "Mecanismos utilizados para almacenar información de forma permanente.",
          deQueTrata:
            "Se encarga de conservar los datos de una aplicación para que permanezcan disponibles después de finalizar una ejecución.",
          paraQueSirve:
            "Permite almacenar usuarios, productos, transacciones y cualquier otra información necesaria para el funcionamiento del sistema.",
          description:
            "La persistencia conecta la lógica de negocio con mecanismos de almacenamiento como bases de datos relacionales, NoSQL o sistemas de archivos.",
          keyPoints: [
            "Bases de datos relacionales.",
            "Bases de datos NoSQL.",
            "ORM.",
            "Repositorios.",
            "Transacciones.",
          ],
          example:
            "Una aplicación de inventario utiliza PostgreSQL para almacenar productos, cantidades disponibles y movimientos de stock.",
        },
        {
          id: "arquitectura-integracion",
          label: "Arquitectura",
          category: "integracion",
          summary:
            "Organización general de los componentes y relaciones de un sistema.",
          deQueTrata:
            "Define cómo se estructura una solución y cómo interactúan sus diferentes componentes para cumplir los requisitos del negocio.",
          paraQueSirve:
            "Sirve como guía para construir sistemas mantenibles, escalables, seguros y preparados para evolucionar.",
          description:
            "La arquitectura integra decisiones sobre componentes, comunicación, infraestructura, datos y tecnologías.",
          keyPoints: [
            "Componentes.",
            "Comunicación.",
            "Tecnologías.",
            "Infraestructura.",
            "Decisiones arquitectónicas.",
          ],
          example:
            "Una aplicación puede utilizar Angular en el frontend, Node.js en el backend y PostgreSQL como sistema de persistencia.",
        },
        {
          id: "calidad-integracion",
          label: "Calidad",
          category: "integracion",
          summary:
            "Evaluación de las características que determinan la calidad de un sistema.",
          deQueTrata:
            "Integra atributos como rendimiento, disponibilidad, seguridad, escalabilidad, mantenibilidad y usabilidad.",
          paraQueSirve:
            "Permite comprobar que la solución no solo funciona, sino que también cumple las expectativas técnicas y de negocio.",
          description:
            "Los atributos de calidad influyen directamente en las decisiones arquitectónicas y de diseño.",
          keyPoints: [
            "Rendimiento.",
            "Seguridad.",
            "Disponibilidad.",
            "Escalabilidad.",
            "Mantenibilidad.",
          ],
          example:
            "Una aplicación bancaria necesita alta disponibilidad y seguridad incluso si eso aumenta la complejidad de la arquitectura.",
        },
        {
          id: "solid-integracion",
          label: "SOLID",
          category: "integracion",
          summary:
            "Principios de diseño que ayudan a construir software orientado a objetos mantenible y flexible.",
          deQueTrata:
            "Integra cinco principios que permiten reducir el acoplamiento y mejorar la organización de las clases y componentes.",
          paraQueSirve:
            "Sirve para crear código preparado para cambios, pruebas y ampliaciones futuras.",
          description:
            "SOLID se relaciona directamente con conceptos como arquitectura hexagonal, patrones de diseño, Clean Code y separación de responsabilidades.",
          keyPoints: [
            "Single Responsibility.",
            "Open/Closed.",
            "Liskov Substitution.",
            "Interface Segregation.",
            "Dependency Inversion.",
          ],
          example:
            "Una aplicación utiliza interfaces para que el dominio dependa de abstracciones en lugar de depender directamente de una base de datos.",
        },
        {
          id: "patrones-integracion",
          label: "Patrones de Diseño",
          category: "integracion",
          summary:
            "Soluciones reutilizables para problemas frecuentes de diseño de software.",
          deQueTrata:
            "Integra patrones como Singleton, Factory Method, Strategy y Observer dentro de las soluciones arquitectónicas y de diseño.",
          paraQueSirve:
            "Permite aplicar soluciones conocidas y probadas para resolver problemas comunes de estructura y comportamiento.",
          description:
            "Los patrones complementan los principios de diseño y pueden utilizarse dentro de diferentes estilos y arquitecturas de software.",
          keyPoints: [
            "Singleton.",
            "Factory Method.",
            "Strategy.",
            "Observer.",
            "Reutilización de soluciones.",
          ],
          example:
            "Una aplicación utiliza Strategy para permitir diferentes métodos de pago y Factory Method para crear los objetos correspondientes.",
        },
      ],
    },
  ],
};
