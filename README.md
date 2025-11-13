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

oaefioisdgf

- useEffect()

szkidgiol

## ¿Cómo usar mi demo?

B