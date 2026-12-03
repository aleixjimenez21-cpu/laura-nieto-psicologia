# Cómo conseguir las cinco reseñas

El carrusel de la Home ya está montado y funcionando. Lo único que falta
es el texto real. Este documento tiene todo lo necesario para tenerlo
resuelto en una semana.

---

## 1. A quién pedírselas

Cinco personas que ya hayan terminado o lleven tiempo en seguimiento, y
con las que Laura tenga trato cómodo. Mejor variadas: alguien de ansiedad,
alguien de pareja, un padre o una madre de un menor, alguien de online.
Así cada reseña habla de un servicio distinto en vez de repetir lo mismo.

**No** pedírselas a alguien que esté en un momento delicado del proceso.
La relación terapéutica no es simétrica y un paciente puede sentir que no
puede decir que no.

## 2. El mensaje

Para enviar por WhatsApp. Laura puede cambiarlo a su manera, pero
conviene que mantenga las tres cosas marcadas: que es voluntario, que no
pasa nada si dice que no, y que firma solo con el nombre de pila.

> Hola [nombre], ¿qué tal?
>
> Te escribo por una cosa que no tiene nada que ver con las sesiones.
> Estamos montando la web del centro y me gustaría poner unas pocas
> opiniones de personas que han venido.
>
> Si te apetece, serían dos o tres frases tuyas contando cómo fue tu
> experiencia. Lo que quieras, con tus palabras. Iría firmado solo con tu
> nombre de pila y la inicial del apellido, nunca el nombre completo ni
> nada que permita identificarte.
>
> Y si prefieres que no, dímelo sin más y aquí no ha pasado nada. No
> afecta absolutamente a nada.
>
> Gracias.

## 3. El consentimiento

Una reseña en la web de un centro de psicología revela que esa persona ha
ido a terapia. Eso es un dato de salud: categoría especial del artículo 9
del RGPD. Hace falta consentimiento **expreso**, y conviene tenerlo por
escrito, aunque sea en el propio WhatsApp.

Texto para que la persona lo responda o lo firme:

> Autorizo a [RAZÓN SOCIAL] a publicar en su página web el texto que he
> facilitado, firmado con mi nombre de pila y la inicial de mi apellido.
> Sé que puedo retirar esta autorización en cualquier momento escribiendo
> a Jnalcover.psico@gmail.com, y que el texto se retirará de la web.

Guardar las cinco autorizaciones en una carpeta. Si alguien la retira, se
quita esa reseña y punto.

## 4. Qué NO hacer

- **No retocar el texto.** Ni corregir el estilo, ni "mejorarlo". Si se
  reescribe deja de ser suyo y vuelve a ser publicidad inventada. Faltas
  de ortografía sí se pueden arreglar.
- **No pedir que mencionen resultados.** "Me curó la ansiedad" es un
  testimonio de resultado terapéutico y en publicidad sanitaria es
  terreno resbaladizo.
- **No incentivarlas.** Ni descuento, ni sesión gratis, ni regalo.
- **No inventarlas.** Desde el 28 de mayo de 2022 incluir o encargar
  reseñas falsas es práctica desleal en España (Real Decreto-ley 24/2021,
  que añadió los apartados 7 y 8 al artículo 27 de la Ley de Competencia
  Desleal). Y el artículo 20.4 de la Ley General para la Defensa de los
  Consumidores, reformado por la Ley 10/2025, obliga a explicar cómo se
  comprueba que las reseñas vienen de clientes reales.

## 5. Antes de publicarlas: preguntar al colegio

Esto es publicidad sanitaria. Antes de subir testimonios de pacientes
conviene una consulta al colegio profesional (previsiblemente el COPC)
sobre qué permite su código deontológico en materia de publicidad. Es una
llamada de cinco minutos y evita un disgusto.

## 6. Dónde se pegan

En `src/content/resenas.ts`. Cada hueco:

```ts
{
  id: "resena-1",
  texto: "Aquí el texto literal de la persona.",
  firma: "Marta G.",
  contexto: "madre de una paciente",  // o null
  real: true,                          // <- esto es lo que la activa
}
```

En cuanto las cinco tengan `real: true`, el aviso de "pendiente"
desaparece solo del apartado.

---

## Aparte: el perfil de Google

Buscando el centro en Google Maps no aparece una ficha de negocio con
reseñas. Para un centro local eso pesa más que las reseñas de la web: la
mayoría de la gente de Alcover y alrededores va a buscar "psicólogo
Alcover" en Google y lo que verá serán las fichas de la competencia.

Crear el perfil es gratis (Google Business Profile), y las mismas cinco
personas que escriban la reseña para la web pueden dejarla también ahí.
Eso sí vale doble: sale en el mapa y es verificable.
