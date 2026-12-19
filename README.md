# Miyako-MD

![Miyako · BY ABRAHAN-M](src/assets/banner.jpg)

Bot de WhatsApp en TypeScript con [Yae-Baileys](https://github.com/Abrahan987/Yae-Baileys). Requiere Node.js 24 y Git.

## Arranque

Si Miyako-MD y Yae-Miku-Bot están juntos en el escritorio, abre PowerShell en Miyako-MD y ejecuta

```powershell
npm.cmd install
$env:YAE_CONFIG = "../Yae-Miku-Bot/config.ts"
npm.cmd run build
npm.cmd test
npm.cmd start
```

Escanea el QR de la terminal desde Dispositivos vinculados. La sesión se guarda en `storage/session/`. Usa almacenamiento persistente en el servidor y conserva la sesión en privado.

## Configuración

Para conservar la ruta al reiniciar, crea un archivo local `.env` en la raíz de Miyako con esta línea

```dotenv
YAE_CONFIG=../Yae-Miku-Bot/config.ts
```

Usa solo una copia local de confianza. Al iniciar, Miyako lee las asignaciones literales de `global.owner` y `global.key` sin ejecutar el archivo de Yae. Si Yae está en otro servidor, define `MIYAKO_OWNER` (número internacional) y `STELLAR_KEY` en el panel del servidor y omite `YAE_CONFIG`. Estas variables tienen prioridad. La clave solo se necesita para Stellar. Nunca publiques el archivo .env.

Edita `config.ts` para personalizar nombre, prefijos, owners adicionales, acceso público, banner, estilo, límites y rutas de API. Un banner vacío activa el menú de texto. Reinicia para aplicar cambios o usa `npm run dev` durante el desarrollo. El modo dev reinicia el proceso al editar archivos importados.

## Comandos

| Comando | Función |
| --- | --- |
| .menu | Muestra los plugins y sus descripciones |
| .ping | Mide la espera de un ciclo de Node, sin medir la red |
| .status | Muestra el tiempo activo y la memoria RSS |

Prueba desde otra cuenta. Miyako ignora mensajes propios y conserva hasta 1024 identificadores recientes. Al llegar al límite de ocho comandos simultáneos, omite los nuevos hasta liberar un cupo.

## Agregar un plugin

Guarda este ejemplo en `src/plugins/hola.ts` y reinicia. El menú se genera al arrancar.

```ts
import { defineCommand } from '../types/bot.ts'

export default defineCommand({
  name: 'hola',
  description: 'Saludo',
  async run({ reply, format }) {
    return reply(format('Hola', ['¿Cómo estás?']))
  }
})
```

Usa `ownerOnly: true` para limitar un comando. El contexto incluye `stellar`, por ejemplo `await stellar('interaction', { inter: 'slap' })` devuelve una respuesta HTTP. Las rutas de la API están disponibles para plugins, sin comandos de descarga activados.
