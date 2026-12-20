# Miyako-MD

![Miyako · BY ABRAHAN-M](src/assets/banner.jpg)

Bot de WhatsApp en TypeScript con [Yae-Baileys](https://github.com/Abrahan987/Yae-Baileys). Requiere Node.js 24 y Git.

## Arranque

Abre PowerShell en la carpeta del bot.

```powershell
npm.cmd install
npm.cmd start
```

Escanea el QR en Dispositivos vinculados. La sesión queda en `storage/session/`. Conserva esa carpeta en privado y usa almacenamiento persistente.

## Configuración

Ajusta el nombre, los prefijos, el banner y el estilo en `config.ts`. Los comandos públicos funcionan sin configurar un owner. Los comandos exclusivos quedan bloqueados hasta que indiques uno.

Puedes usar la variable de entorno `MIYAKO_OWNER` con tu número internacional. Si ya tienes una copia de confianza de Yae, `YAE_CONFIG` permite leer el owner de su `config.ts`. Si la ruta no existe, Miyako inicia igualmente. El archivo `.env` del repositorio contiene solo una ruta de ejemplo y es público. Nunca escribas claves allí.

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

Usa `ownerOnly: true` para limitar un comando.
