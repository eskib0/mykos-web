export type Lang = 'es' | 'en'

export const translations = {
  es: {
    nav: {
      features: 'Características',
      architecture: 'Arquitectura',
      providers: 'Proveedores',
      voice: 'Voz',
      cli: 'CLI',
      security: 'Seguridad',
      install: 'Instalación',
    },
    hero: {
      badge: 'v3.0.0 — Super Panel, Llamada Local Unificada (Igor) & Contexto 2M',
      subtitle: 'Plataforma soberana de inteligencia artificial con Super Panel, pasarela multimodelo, enjambre Swarm, bóveda Cortex y voz 100% local con Igorito para',
      linux: 'Linux',
      and: 'y',
      windows: 'Windows',
      tagline: 'Super Panel (Preview + PTY + CDP Browser) · Unified Local Voice (0 VRAM) · Swarm Factories & Cortex · 2M Context',
      cta: 'Descargar v3.0.0 →',
      github: 'Ver en GitHub',
      stats: [
        { value: '129', label: 'Rutas' },
        { value: '66', label: 'Políticas HMAC' },
        { value: '207', label: 'Herramientas REA' },
        { value: '13+', label: 'Proveedores IA' },
      ],
    },
    teaser: {
      badge: 'DEMO OFICIAL · 48s',
      title: 'Conoce a MyKOS en acción',
      subtitle: 'Inferencia local en GPU a 40+ tok/s, control de riesgo criptográfico y voz propia. Tu máquina, tus reglas.',
    },
    features: {
      title: 'Todo en un solo',
      highlight: 'ecosistema',
      subtitle: 'Desde la inferencia local hasta la ingeniería inversa, MyKOS cubre todo lo que necesitas para trabajar con IA de forma privada y potente.',
      items: [
        {
          icon: '🔐',
          title: 'Gateway Seguro + Super Panel',
          description: '129 rutas con 66 políticas HMAC firmadas, Super Panel unificado (vista previa de archivos, terminal PTY real opt-in y navegador CDP anti-SSRF) y almacén ACID.',
        },
        {
          icon: '🐝',
          title: 'MyKOS Swarm',
          description: 'Motor multi-agente híbrido nube + GPU local sobre tablón #seq con @menciones, 7 plantillas (incl. Factoría de Software de 4 agentes), timeout 900 s y reportes a Cortex.',
        },
        {
          icon: '🕸️',
          title: 'MyKOS Cortex',
          description: 'Bóveda Markdown soberana como camino único de memoria con [[wikilinks]], grafo de fuerzas D3 a 60 fps y sincronización viva en segundo plano.',
        },
        {
          icon: '🧠',
          title: 'Multi-Modelo',
          description: 'Claude, OpenAI Codex, Amazon Bedrock (AWS Login + SigV4), Gemini, Qwen Code, Meta AI, Grok, Mistral, NVIDIA, Kimi y OpenRouter con OAuth + API Key.',
        },
        {
          icon: '⚡',
          title: 'Inferencia Local',
          description: 'Strata CUDA (Qwen 4 35B-A3B / 125B MoE), llama.cpp CUDA (visión multimodal + reasoning_effort) y Ollama con gestión automática de VRAM y telemetría de tok/s y TTFT.',
        },
        {
          icon: '🎙️',
          title: 'Voz 100% Local Unificada',
          description: 'Phonon-40M-ES (voz barítono Igor a 0 MB VRAM) + Whisper en local con ventana flotante Muse Igorito (4 estados) unificando voz y teclado, más OpenAI Realtime y Gemini Live.',
        },
        {
          icon: '🎨',
          title: 'Estudio Multimedia',
          description: 'Generación local de imágenes y vídeo con ComfyUI (FLUX.1 y Wan 2.1) y Pollinations integrada directamente en el flujo de trabajo.',
        },
        {
          icon: '🔬',
          title: 'Ingeniería Inversa (REA)',
          description: '207 herramientas MCP para decompilación nativa, análisis de ELF/PE/Mach-O/APK/WASM y auditoría de bundles JS.',
        },
        {
          icon: '🖥️',
          title: 'Apps de Escritorio',
          description: 'Suite nativa para Linux incluida en el repo: Monitor de sistema en tiempo real (GTK4) y Analizador de disco (PySide6), más el repo complementario MyKOS-Whats (Qt6).',
          link: 'https://github.com/eskib0/mykos-whats',
          linkText: 'Ver MyKOS-Whats en GitHub',
        },
      ],
    },
    architecture: {
      title: 'Arquitectura',
      highlight: 'separada',
      subtitle: 'El Gateway decide y guarda. El Worker ejecuta. Frontera clara, seguridad total.',
      layers: [
        { icon: '🌐', label: 'Navegador Web / UI (v3.0.0)', detail: 'http://127.0.0.1:3210 · Super Panel · Ventana Muse Igorito · Grafo Cortex · Tablón Swarm' },
        { icon: '🔐', label: 'MyKOS Gateway (Node.js)', detail: '129 rutas · 66 políticas HMAC · Contexto hasta 2M · Parada en seco (■) · Almacén ACID' },
        { icon: '⚙️', label: 'Trabajador Python (server.py)', detail: '127.0.0.1:3211 · Core + 13 módulos tools · Swarm Factories · Cortex Vault · HMAC' },
        { icon: '🧠', label: 'Motores y Proveedores', detail: 'Strata Qwen 4 · llama.cpp · Ollama · Bedrock · Claude · OpenAI · Gemini · Qwen · Meta AI · Grok · Mistral · REA · ComfyUI' },
      ],
      security: {
        title: 'Seguridad por diseño',
        text: 'Cero secretos en el repositorio. Credenciales cifradas con',
        text2: '. Aislamiento de red en',
        text3: '. Verificación de Host, Origin y tokens en tiempo constante.',
      },
    },
    providers: {
      title: 'Proveedores',
      highlight: 'integrados',
      subtitle: 'Un solo gateway para todos los modelos. Locales y remotos, con autenticación segura.',
    },
    voice: {
      title: 'Motor de',
      highlight: 'voz',
      subtitle: 'Voz 100% local con transcripción y síntesis de alta calidad. Sin enviar audio a servicios externos.',
      engines: [
        {
          icon: '👂',
          name: 'Whisper (STT)',
          model: 'large-v3-turbo',
          description: 'Transcripción persistente en segundo plano. Autodetección de idioma y caché local.',
          specs: ['Proceso persistente', 'Sin envío a la nube', 'Autodetección de idioma'],
          color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
        },
        {
          icon: '🗣️',
          name: 'Chatterbox (TTS GPU)',
          model: 'Multilingual · CUDA',
          description: 'Síntesis de voz de alta naturalidad en español con voces Álvaro y Elvira sobre CUDA.',
          specs: ['Voces Álvaro y Elvira', 'Alta naturalidad', 'Fallback automático a CPU'],
          color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30',
        },
        {
          icon: '⚡',
          name: 'Phonon-40M-ES (TTS CPU · Por defecto)',
          model: 'Voz Igor · 0 MB VRAM · ~512 ms',
          description: 'Motor TTS principal de v3.0.0 en CPU sin gastar VRAM, dejando el 100% de la GPU libre para el LLM en llamada local con Igorito.',
          specs: ['Voz barítono Igor + 24 voces ES', '0 MB VRAM', 'Unificado con chat escrito'],
          color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
        },
      ],
      realtime: {
        title: 'Llamadas en tiempo real',
        description: 'Streaming frase a frase (NDJSON) en modo local, o conexión bidireccional de baja latencia con OpenAI WebRTC y Gemini Live.',
      },
    },
    cli: {
      title: 'Control total desde la',
      highlight: 'terminal',
      subtitle: 'Un solo comando `mykos` para gestionar todo el ecosistema.',
      commands: [
        {
          category: '🚀 Servidor',
          items: [
            { cmd: 'mykos run', desc: 'Arranca MyKOS con logo y logs en vivo' },
            { cmd: 'mykos start', desc: 'Arranca en segundo plano' },
            { cmd: 'mykos status', desc: 'Estado del Gateway, Backend y Almacén' },
            { cmd: 'mykos stop', desc: 'Detiene todo limpiamente' },
          ],
        },
        {
          category: '🩺 Diagnóstico',
          items: [
            { cmd: 'mykos doctor', desc: 'Diagnóstico integral del sistema' },
            { cmd: 'mykos doctor --fix', desc: 'Repara permisos y procesos huérfanos' },
            { cmd: 'mykos doctor --deep', desc: 'Diagnóstico + 6 baterías de seguridad' },
            { cmd: 'mykos test', desc: 'Ejecuta todos los tests' },
          ],
        },
        {
          category: '💾 Almacén',
          items: [
            { cmd: 'mykos store status', desc: 'Revisiones, copias e instantáneas' },
            { cmd: 'mykos store verify', desc: 'Verifica integridad de documentos' },
            { cmd: 'mykos store repair', desc: 'Restaura documentos dañados' },
            { cmd: 'mykos store export', desc: 'Exporta datos a JSON' },
          ],
        },
        {
          category: '🔬 REA',
          items: [
            { cmd: 'mykos rea status', desc: 'Estado del motor REA (207 herramientas)' },
            { cmd: 'mykos rea tools [filtro]', desc: 'Lista o busca herramientas MCP' },
            { cmd: 'mykos rea inspect <prog>', desc: 'Analiza un binario o programa' },
            { cmd: 'mykos rea call <tool>', desc: 'Invoca herramienta MCP directamente' },
          ],
        },
      ],
    },
    security: {
      title: 'Privacidad y',
      highlight: 'seguridad',
      subtitle: 'Tu datos, tu máquina, tu control. Sin excepciones.',
      items: [
        {
          icon: '🔑',
          title: 'Cero secretos en el repo',
          description: 'Todas las credenciales se cifran localmente con mykos-sealed-v1 (HMAC-SHA256 + clave maestra local con permisos 0600).',
        },
        {
          icon: '🌐',
          title: 'Aislamiento de red',
          description: 'Gateway y Worker escuchan exclusivamente en 127.0.0.1. Verificación de Host, Origin y tokens en tiempo constante.',
        },
        {
          icon: '🖥️',
          title: 'Terminal PTY desconectada por defecto',
          description: 'Las rutas /api/pty/* vienen bloqueadas de fábrica hasta activar mykos terminal on, depurando siempre tokens y claves API del entorno.',
        },
        {
          icon: '📁',
          title: 'Raíces autorizadas',
          description: 'Las herramientas de ficheros solo operan dentro de carpetas declaradas en allowed_roots.json. Bloqueo por código de /.',
        },
        {
          icon: '🛡️',
          title: '3 modos de permiso',
          description: 'Solo lectura, supervisado (por defecto) y acceso total. Aprobaciones granulares con opción una vez, por sesión o permanente.',
        },
        {
          icon: '💾',
          title: 'Almacén ACID',
          description: 'Escrituras atómicas con control de revisión, copias de seguridad rotativas, instantáneas diarias y diario SHA-256.',
        },
      ],
    },
    install: {
      title: 'Instalación',
      highlight: 'rápida',
      subtitle: 'Un solo comando y listo. Soporte nativo para Linux y Windows.',
      linux: '🐧 Linux',
      windows: '🪟 Windows',
      checks: [
        'Verifica Node.js ≥ 20 y Python ≥ 3.10',
        'Crea entorno virtual e instala dependencias',
        'Enlaza el comando `mykos` globalmente',
        'Instala accesos directos de escritorio',
      ],
    },
    cta: {
      title: '¿Listo para probar MyKOS?',
      subtitle: 'Explora el código, contribuye o simplemente úsalo. Es open source.',
      button: 'Ver repositorio en GitHub',
    },
    footer: {
      madeWith: 'Hecho con ❤️',
    },
  },
  en: {
    nav: {
      features: 'Features',
      architecture: 'Architecture',
      providers: 'Providers',
      voice: 'Voice',
      cli: 'CLI',
      security: 'Security',
      install: 'Install',
    },
    hero: {
      badge: 'v3.0.0 — Super Panel, Unified Local Voice (Igor) & 2M Context',
      subtitle: 'Sovereign AI platform with Antigravity-style Super Panel, multi-model gateway, hybrid Swarm, Cortex vault and 100% local voice with Igorito for',
      linux: 'Linux',
      and: 'and',
      windows: 'Windows',
      tagline: 'Super Panel (Preview + PTY + CDP Browser) · Unified Local Voice (0 VRAM) · Swarm Factories & Cortex · 2M Context',
      cta: 'Download v3.0.0 →',
      github: 'View on GitHub',
      stats: [
        { value: '129', label: 'Routes' },
        { value: '66', label: 'HMAC Policies' },
        { value: '207', label: 'REA Tools' },
        { value: '13+', label: 'AI Providers' },
      ],
    },
    teaser: {
      badge: 'OFFICIAL DEMO · 48s',
      title: 'Meet MyKOS in Action',
      subtitle: '40+ tok/s local GPU inference, cryptographic safety perimeter, and native voice. Your machine, your rules.',
    },
    features: {
      title: 'Everything in one',
      highlight: 'ecosystem',
      subtitle: 'From local inference to reverse engineering, MyKOS covers everything you need to work with AI privately and powerfully.',
      items: [
        {
          icon: '🔐',
          title: 'Secure Gateway + Super Panel',
          description: '129 routes with 66 signed HMAC policies, unified Super Panel (file preview, opt-in real PTY terminal & anti-SSRF CDP browser) and ACID store.',
        },
        {
          icon: '🐝',
          title: 'MyKOS Swarm',
          description: 'Hybrid cloud + local GPU multi-agent engine over a #seq board with @mentions, 7 templates (incl. 4-Agent Software Factory), 900s timeout and Cortex reports.',
        },
        {
          icon: '🕸️',
          title: 'MyKOS Cortex',
          description: 'Sovereign Markdown vault as the single memory path with [[wikilinks]], 60fps D3 force graph and live background synchronization.',
        },
        {
          icon: '🧠',
          title: 'Multi-Model',
          description: 'Claude, OpenAI Codex, Amazon Bedrock (AWS Login + SigV4), Gemini, Qwen Code, Meta AI, Grok, Mistral, NVIDIA, Kimi and OpenRouter with dual OAuth + API Key.',
        },
        {
          icon: '⚡',
          title: 'Local Inference',
          description: 'Strata CUDA (Qwen 4 35B-A3B / 125B MoE), llama.cpp CUDA (multimodal vision + reasoning_effort) and Ollama with automatic VRAM management and tok/s & TTFT telemetry.',
        },
        {
          icon: '🎙️',
          title: 'Unified 100% Local Voice',
          description: 'Phonon-40M-ES (Igor baritone voice at 0 MB VRAM) + local Whisper with Muse floating Igorito card unifying voice & keyboard, plus OpenAI Realtime and Gemini Live.',
        },
        {
          icon: '🎨',
          title: 'Media Studio',
          description: 'Local image and video generation with ComfyUI (FLUX.1 and Wan 2.1) and Pollinations built right into your workflow.',
        },
        {
          icon: '🔬',
          title: 'Reverse Engineering (REA)',
          description: '207 MCP tools for native decompilation, ELF/PE/Mach-O/APK/WASM analysis and JS bundle auditing.',
        },
        {
          icon: '🖥️',
          title: 'Desktop Apps',
          description: 'Native Linux suite in the repo: real-time system monitor (GTK4) and disk analyzer (PySide6), plus the companion MyKOS-Whats repo (Qt6).',
          link: 'https://github.com/eskib0/mykos-whats',
          linkText: 'View MyKOS-Whats on GitHub',
        },
      ],
    },
    architecture: {
      title: 'Separated',
      highlight: 'architecture',
      subtitle: 'The Gateway decides and stores. The Worker executes. Clear boundary, total security.',
      layers: [
        { icon: '🌐', label: 'Web Browser / UI (v3.0.0)', detail: 'http://127.0.0.1:3210 · Super Panel · Muse Igorito Window · Cortex Graph · Swarm Board' },
        { icon: '🔐', label: 'MyKOS Gateway (Node.js)', detail: '129 routes · 66 HMAC policies · Up to 2M Context · Instant Stop (■) · ACID store' },
        { icon: '⚙️', label: 'Python Worker (server.py)', detail: '127.0.0.1:3211 · Core + 13 tool modules · Swarm Factories · Cortex Vault · HMAC' },
        { icon: '🧠', label: 'Engines & Providers', detail: 'Strata Qwen 4 · llama.cpp · Ollama · Bedrock · Claude · OpenAI · Gemini · Qwen · Meta AI · Grok · Mistral · REA · ComfyUI' },
      ],
      security: {
        title: 'Security by design',
        text: 'Zero secrets in the repository. Credentials encrypted with',
        text2: '. Network isolation on',
        text3: '. Host, Origin and token verification in constant time.',
      },
    },
    providers: {
      title: 'Integrated',
      highlight: 'providers',
      subtitle: 'One gateway for all models. Local and remote, with secure authentication.',
    },
    voice: {
      title: 'Voice',
      highlight: 'engine',
      subtitle: '100% local voice with high-quality transcription and synthesis. No audio sent to external services.',
      engines: [
        {
          icon: '👂',
          name: 'Whisper (STT)',
          model: 'large-v3-turbo',
          description: 'Persistent background transcription. Auto language detection and local cache.',
          specs: ['Persistent process', 'No cloud upload', 'Auto language detection'],
          color: 'from-blue-500/20 to-cyan-500/20 border-blue-500/30',
        },
        {
          icon: '🗣️',
          name: 'Chatterbox (GPU TTS)',
          model: 'Multilingual · CUDA',
          description: 'High naturalness Spanish voice synthesis with Álvaro and Elvira voices on CUDA.',
          specs: ['Álvaro & Elvira voices', 'High naturalness', 'Auto CPU fallback'],
          color: 'from-purple-500/20 to-pink-500/20 border-purple-500/30',
        },
        {
          icon: '⚡',
          name: 'Phonon-40M-ES (CPU TTS · Default)',
          model: 'Igor Voice · 0 MB VRAM · ~512 ms',
          description: 'Default v3.0.0 CPU TTS engine using zero VRAM, leaving 100% of GPU memory free for your local LLM during live Igorito calls.',
          specs: ['Igor baritone + 24 ES voices', 'Zero VRAM', 'Unified with typed chat'],
          color: 'from-emerald-500/20 to-teal-500/20 border-emerald-500/30',
        },
      ],
      realtime: {
        title: 'Real-time calls',
        description: 'Phrase-by-phrase streaming (NDJSON) in local mode, or low-latency bidirectional connection with OpenAI WebRTC and Gemini Live.',
      },
    },
    cli: {
      title: 'Full control from the',
      highlight: 'terminal',
      subtitle: 'A single `mykos` command to manage the entire ecosystem.',
      commands: [
        {
          category: '🚀 Server',
          items: [
            { cmd: 'mykos run', desc: 'Start MyKOS with logo and live logs' },
            { cmd: 'mykos start', desc: 'Start in background' },
            { cmd: 'mykos status', desc: 'Gateway, Backend and Store status' },
            { cmd: 'mykos stop', desc: 'Clean shutdown' },
          ],
        },
        {
          category: '🩺 Diagnostics',
          items: [
            { cmd: 'mykos doctor', desc: 'Full system diagnostics' },
            { cmd: 'mykos doctor --fix', desc: 'Fix permissions and orphan processes' },
            { cmd: 'mykos doctor --deep', desc: 'Diagnostics + 6 security test suites' },
            { cmd: 'mykos test', desc: 'Run all tests' },
          ],
        },
        {
          category: '💾 Store',
          items: [
            { cmd: 'mykos store status', desc: 'Revisions, copies and snapshots' },
            { cmd: 'mykos store verify', desc: 'Verify document integrity' },
            { cmd: 'mykos store repair', desc: 'Restore damaged documents' },
            { cmd: 'mykos store export', desc: 'Export data to JSON' },
          ],
        },
        {
          category: '🔬 REA',
          items: [
            { cmd: 'mykos rea status', desc: 'REA engine status (207 tools)' },
            { cmd: 'mykos rea tools [filter]', desc: 'List or search MCP tools' },
            { cmd: 'mykos rea inspect <prog>', desc: 'Analyze a binary or program' },
            { cmd: 'mykos rea call <tool>', desc: 'Invoke MCP tool directly' },
          ],
        },
      ],
    },
    security: {
      title: 'Privacy and',
      highlight: 'security',
      subtitle: 'Your data, your machine, your control. No exceptions.',
      items: [
        {
          icon: '🔑',
          title: 'Zero secrets in repo',
          description: 'All credentials are encrypted locally with mykos-sealed-v1 (HMAC-SHA256 + local master key with 0600 permissions).',
        },
        {
          icon: '🌐',
          title: 'Network isolation',
          description: 'Gateway and Worker listen exclusively on 127.0.0.1. Host, Origin and token verification in constant time.',
        },
        {
          icon: '🖥️',
          title: 'PTY terminal locked by default',
          description: 'The /api/pty/* routes stay disabled out of the box until enabled via mykos terminal on, scrubbing tokens and API keys from the environment.',
        },
        {
          icon: '📁',
          title: 'Authorized roots',
          description: 'File tools only operate within folders declared in allowed_roots.json. Code-level blocking of /.',
        },
        {
          icon: '🛡️',
          title: '3 permission modes',
          description: 'Read-only, supervised (default) and full access. Granular approvals with once, per-session or permanent options.',
        },
        {
          icon: '💾',
          title: 'ACID store',
          description: 'Atomic writes with revision control, rotating backups, daily snapshots and SHA-256 journal.',
        },
      ],
    },
    install: {
      title: 'Quick',
      highlight: 'installation',
      subtitle: 'One command and you\'re ready. Native support for Linux and Windows.',
      linux: '🐧 Linux',
      windows: '🪟 Windows',
      checks: [
        'Verifies Node.js ≥ 20 and Python ≥ 3.10',
        'Creates virtual environment and installs dependencies',
        'Links the `mykos` command globally',
        'Installs desktop shortcuts',
      ],
    },
    cta: {
      title: 'Ready to try MyKOS?',
      subtitle: 'Explore the code, contribute or just use it. It\'s open source.',
      button: 'View repository on GitHub',
    },
    footer: {
      madeWith: 'Made with ❤️',
    },
  },
}
