# Explicacion sobre los componentes creados:

1. Componente FORMULARIO NUEVA MASCOTA: 
    Componente creado con el fin de poder agrupar el formulario en un solo lugar para poder mantener el app.jsx mas limpio, este componete tiene la funcionalidad de mandar a llamar a la funcion traida desde el context ONAGREGAR() la cual manda a llamara la funcion dispatch del reducer para poder crear un nuevo objeto y meterlo dentro del estado de MASCOTAS con los datos ingresados.

2. Componente TABLA MASCOTAS: 
    Componente creado con el fin de poder realizar un renderizado condicional para poder llamar a este componente si se cumple una condicion dada, el cual es una tabla.

3. Componente CARD MASCOTA: 
    Componente creado con el fin de poder recorrer todos los elementos dentro del state.mascotas para asi poder ingresar el numero de mascotas indefinidas, porque siempre que aumente el state.mascotas este se recorre y por cada uno devuelve el cuerpo de una fila de una tabla. 

4. Componente Estadisticas:
    Componente creado con el fin de poder mostrar las estadisticas finales del registro de mascotas.

# Explicacion sobre las acciones implementadas en el reducer:
 En el reducer las acciones implementadas fueron:

1.Agregar Mascota: accion encargada de poder agregar nuevos objetos al array de mascotas.

2.Marcar Adoptado: accion encargada de poder marcar una mascota como adoptada, aumentar el contador de mascotas adoptadas y disminuir el contador de mascotas disponibles.

3.Marcar Disponible: accion encargada de poder marcar una mascota como disponible,aumentar el contador de mascotas disponibles y disminuir el contador de mascotas adoptadas.

4.Eliminar Mascota: accion encargada de eliminar del array de mascotas el objeto seleccionado para eliminar, disminuir el contador de total mascotas y disminuir el contador de acuerdo al objeto eliminado puede ser total adopatados o total disponibles.