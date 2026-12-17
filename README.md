# Christmas Swipe — Mirador Gamero

Aplicación inicial Next.js. Requiere las tablas y función submit_ballot ya creadas en Supabase.

1. Copiar .env.example a .env.local y completar las tres variables. Nunca subir claves a GitHub.
2. npm install && npm run dev
3. Crear un usuario administrador en Supabase Authentication > Users. Copiar su UUID y ejecutar: INSERT INTO public.admins(user_id) VALUES ('UUID_REAL');
4. Entrar en /admin, iniciar sesión y cargar las 37 fotos (asignar el departamento correspondiente).
5. Abrir votación desde /admin. El servidor también comprueba las fechas configuradas en Supabase.
6. Importar repositorio en Vercel y configurar las mismas tres variables de entorno. Usar el enlace de producción para el QR.

La interfaz de residente usa una sola ruta con estados internos. El ranking se actualiza manualmente. Validación por departamento no autentica identidad. No se han ejecutado pruebas de integración ni compilación en este entorno. Probar con un concurso separado antes de producción; no insertar votos de prueba en el concurso real. No modificar puertas activas por SQL durante la votación.

## Cantidad variable
Ejecutar configuracion.sql en Supabase antes de desplegar. Ajustar cantidad en el panel administrativo antes de cargar fotos.
