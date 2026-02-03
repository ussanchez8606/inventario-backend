import bcrypt from 'bcrypt';
import mysql from 'mysql2/promise';

// Configuración de conexión a tu base de datos MySQL
const connection = await mysql.createConnection({
  host: 'localhost',     // 💡 Host de tu base de datos (usualmente localhost)
  user: 'root',          // 💡 Usuario de tu base de datos
  password: '',          // 💡 Contraseña de tu base de datos
  database: 'inventario_db' // 💡 Nombre de tu base de datos
});

async function createUser() {
  const nombre = 'Uda';
  const primer_apellido = 'Silva';
  const segundo_apellido = 'Sanchez';
  const email = 'admin@example.com';
  const plainPassword = '123456';  // Contraseña plana
  const rol = 'admin';
  const activo = 1;

  // Hasheamos la contraseña
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  // Insertamos en la base de datos
  const [rows] = await connection.execute(
    'INSERT INTO usuario (nombre, primer_apellido, segundo_apellido, email, password, rol, activo) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [nombre, primer_apellido, segundo_apellido, email, hashedPassword, rol, activo]
  );

  console.log('✅ Usuario creado correctamente:', rows);
  await connection.end();
}

// Ejecutamos
createUser().catch(err => {
  console.error('❌ Error al crear el usuario:', err);
});
