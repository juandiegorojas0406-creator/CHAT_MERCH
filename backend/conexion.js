const sql = require('mssql');  
// Importa el módulo 'mssql' para conectarse a SQL Server

const config = {  
  user: 'sa',  
  // Usuario de SQL Server

  password: '123456789',  
  // Contraseña del usuario

  server: 'DESKTOP-O7DE5SK\\SQLEXPRESS',  
  // Nombre de la instancia de SQL Server

  database: 'CHAT_MERCH',  
  // Nombre de la base de datos

  port: 1433,  
  // Puerto estándar de SQL Server

  options: {  
    encrypt: false,  
    // No encripta la conexión  

    trustServerCertificate: true  
    // Permite confiar en el certificado del servidor
  }  
};  

async function conectar() {  
  // Función asíncrona para conectar a SQL Server
  console.log('Iniciando conexión 🚀');  
  // Muestra un mensaje antes de intentar conectar  

  try {  
    let pool = await sql.connect(config);  
    // Intenta abrir una conexión con la configuración

    console.log('✅ Conexión exitosa a SQL Server');  
    // Mensaje si la conexión fue correcta  

    await pool.close();  
    // Cierra la conexión al terminar  
  } catch (err) {  
    console.error(`❌ Error al conectar a SQL Server: ${err.message}`);  
    // Muestra el mensaje de error (ejemplo: "Login failed for user 'sa'")  
  }  
}  

conectar();  
// Llama a la función para probar la conexión
