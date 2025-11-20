# Autor del proyecto

Éste proyecto React está hecho por Jesús Morilla Martínez

## Resumen de la investigación

1. ¿Qué problemas surgen al intentar compartir datos entre componentes muy anidados o no relacionados mediante props?

Al compartir datos con props entre componentes muy anidados o no relacionados, surge principalmente la "perforación de props" o "prop drilling", donde una prop debe pasar a través de muchos componentes intermedios, así, el código se vuelve tedioso y propenso a errores. Además, elevar el estado hasta un ancestro común para permitir la comunicación puede hacer que la estructura del componente sea innecesariamente compleja y difícil de manejar.

2. ¿Existe una forma en React de crear un “espacio común” donde los componentes puedan leer o modificar información sin necesidad de props?

Si, la forma más robusta y estándar en React para crear un espacio común es la combinación de dos Hooks nativos:

El Hook useState, el Hook useContext, el Hook useRef, el Hook useEffect y el Hook useMemo.

3.  ¿Cómo se crea y se utiliza ese mecanismo?

Los Hooks de React como useState, useContext y useEffect son fundamentales para el desarrollo funcional en React:

- useState()

useState() es el Hook fundamental para que los componentes funcionales puedan gestionar su propio estado.

**Creación/Definición:** Se llama de la siguiente manera: const [variableEstado, setVariableEstado] = useState(valorInicial);

**Devuelve:** Un array con dos elementos: la **variable** que contiene el estado actual y una **función** para actualizar ese estado.

**Uso:** Al llamar a la función setVariableEstado, React actualiza el estado y automáticamente vuelve a renderizar el componente.

**Argumento:** Recibe el valorInicial que tendrá el estado en la primera renderización.

- useContext()

useContext permite a un componente consumir datos de un Contexto de React sin la necesidad de pasar *props* a través de niveles intermedios de componentes (*prop drilling*).

**Creación/Definición:** Se llama así: const valor = useContext(MiContexto);

**Pre-requisito:** El Contexto debe haber sido creado con React.createContext() y su valor debe ser provisto por un <MiContexto.Provider> en un componente padre.

**Devuelve:** Devuelve el **valor actual** que se haya pasado al value del <MiContexto.Provider> más cercano en el árbol.

**Uso:** Con este Hook, cualquier componente anidado puede acceder directamente a los datos globales (como el tema, la configuración de idioma o el usuario autenticado).

**Argumento:** Recibe directamente el objeto **Contexto** que se creó inicialmente.

- useEffect()

useEffect se utiliza para ejecutar código con "efectos secundarios" (interacciones con el mundo exterior: APIs, suscripciones, modificación del DOM) **después** de que el componente se ha renderizado.

**Creación/Definición:** Se llama con una función y un array opcional de dependencias: useEffect(funcionEfecto, arrayDependencias);

**Primer Argumento (funcionEfecto):** Es la lógica del efecto. Opcionalmente, puede devolver una función de **limpieza** (*cleanup*) que se ejecuta antes de la próxima ejecución del efecto o cuando el componente se desmonta.

**Segundo Argumento (arrayDependencias):** Controla la ejecución del efecto:

    Sin array: Se ejecuta después de cada renderizado.

    Array vacío ([]): Se ejecuta solo una vez, después del montaje inicial.
    
    Array con valores ([propA, estadoB]): Se ejecuta solo cuando cualquiera de esos valores cambia.

4. ¿Qué ventajas e inconvenientes presenta frente al lifting state up?

- Ventajas de los Hooks frente al lifting state up

    * Evitan el prop drilling: Con useContext, puedes compartir estado entre componentes sin tener que pasar props por múltiples niveles.

    * Mejor modularidad: useState y useEffect permiten encapsular lógica dentro de componentes funcionales, lo que facilita la reutilización y el mantenimiento.

    * Mayor legibilidad: Los Hooks permiten separar la lógica de efectos secundarios (useEffect) del renderizado, haciendo el código más claro.

    * Componentes más independientes: Cada componente puede gestionar su propio estado con useState, sin depender de un componente padre que lo eleve.

    * Facilitan la composición: Puedes crear custom hooks para reutilizar lógica compleja entre componentes sin duplicar código.

- Inconvenientes frente al lifting state up

    * Mayor dificultad para depurar: Cuando se usan muchos Hooks y contextos, puede ser difícil rastrear el flujo de datos y entender qué componente actualiza qué estado.

    * Rendimiento: useContext puede provocar renders innecesarios si no se optimiza correctamente, mientras que el lifting state up puede ser más predecible en ese sentido.

    * Desorganización: Si se abusa de useEffect para manejar lógica que debería estar en otro lugar (como en Redux o en un custom hook), el componente puede volverse difícil de mantener.

    * No siempre es la mejor opción: En aplicaciones pequeñas o con pocos niveles de componentes, el lifting state up puede ser más simple y directo.

## ¿Cómo usar mi demo?

Esta aplicación utiliza useContext para compartir el estado del contador entre componentes sin necesidad de pasarlo como prop. Esto permite una estructura más limpia y escalable, especialmente útil cuando varios componentes necesitan acceder o modificar el mismo dato.