import pool from "../database/db.js";
import ExcelJS from "exceljs";
// import xlsx from "xlsx";
// Guardar nueva encuesta
export const postEncuesta = async (req, res) => {
  try {
    let { cliente, email, opinion, puntuacion, aceptar_terminos } = req.body;
    console.log('POST /api/encuestas - req.body:', req.body);
    console.log('POST /api/encuestas - req.file:', req.file);
    // Aceptar cliente opcional: si no llega, usar 'Anónimo'
    cliente = cliente && cliente.trim() ? cliente.trim() : "Anónimo";
    let imagenPath = null;

    // Si hay archivo cargado, obtener la ruta
    if (req.file) {
      imagenPath = `/uploads/${req.file.filename}`;
    }

    // Validar campos requeridos (cliente es opcional)
    if (!email || !opinion || !puntuacion || (aceptar_terminos === undefined || aceptar_terminos === null)) {
      return res.status(400).json({
        message: "Faltan campos requeridos: email, opinion, puntuacion o aceptar_terminos",
        payload: null,
      });
    }

    // Normalizar campos 
    puntuacion = Number(puntuacion) || 0;

    // Insertar en la base de datos
    const query = `
      INSERT INTO encuestas (cliente, email, opinion, puntuacion, imagen_path, aceptar_terminos, fecha)
      VALUES (?, ?, ?, ?, ?, ?, NOW())
    `;

    const [result] = await pool.execute(query, [
      cliente,
      email,
      opinion,
      puntuacion,
      imagenPath,
      aceptar_terminos === "true" || aceptar_terminos === true || aceptar_terminos == 1 ? 1 : 0,
    ]);

    return res.status(201).json({
      message: "Encuesta guardada correctamente",
      payload: {
        encuestaId: result.insertId,
        cliente,
        email,
        puntuacion,
        fecha: new Date(),
      },
    });
  } catch (error) {
    console.error("Error al guardar encuesta:", error);
    return res.status(500).json({
      message: "Error al guardar la encuesta",
      error: error.message,
      payload: null,
    });
  }
};

// Obtener todas las encuestas (para Excel export)
export const getAllEncuestas = async (req, res) => {
  try {
    const query = `
      SELECT id, cliente, email, opinion, puntuacion, imagen_path, aceptar_terminos, fecha
      FROM encuestas
      ORDER BY fecha DESC
    `;

    const [encuestas] = await pool.execute(query);

    return res.status(200).json({
      message: "Encuestas obtenidas correctamente",
      payload: encuestas,
    });
  } catch (error) {
    console.error("Error al obtener encuestas:", error);
    return res.status(500).json({
      message: "Error al obtener las encuestas",
      error: error.message,
      payload: null,
    });
  }
};

// Exportar encuestas a Excel
export const exportEncuestasExcel = async (req, res) => {
  try {
    const query = `
      SELECT id, cliente, email, opinion, puntuacion, aceptar_terminos, fecha
      FROM encuestas
      ORDER BY fecha DESC
    `;

    const [encuestas] = await pool.execute(query);

    // Crear un nuevo libro de Excel
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Encuestas");

    // Definir columnas
    worksheet.columns = [
      { header: "ID", key: "id", width: 8 },
      { header: "Cliente", key: "cliente", width: 20 },
      { header: "Email", key: "email", width: 25 },
      { header: "Opinión", key: "opinion", width: 40 },
      { header: "Puntuación", key: "puntuacion", width: 12 },
      { header: "Aceptó Términos", key: "aceptar_terminos", width: 15 },
      { header: "Fecha", key: "fecha", width: 20 },
    ];

    // Estilo para header
    worksheet.getRow(1).font = { bold: true, color: { argb: "FFFFFFFF" } };
    worksheet.getRow(1).fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF667eea" },
    };

    // Agregar filas de datos
    encuestas.forEach((encuesta) => {
      worksheet.addRow({
        id: encuesta.id,
        cliente: encuesta.cliente,
        email: encuesta.email,
        opinion: encuesta.opinion,
        puntuacion: encuesta.puntuacion,
        aceptar_terminos: encuesta.aceptar_terminos ? "Sí" : "No",
        fecha: new Date(encuesta.fecha).toLocaleString("es-AR"),
      });
    });

    // Ajustar altura de filas
    worksheet.eachRow((row) => {
      row.height = 25;
    });

    // Generar el archivo
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="encuestas-${new Date().toISOString().split("T")[0]}.xlsx"`
    );

    await workbook.xlsx.write(res);
    res.end();
  } catch (error) {
    console.error("Error al exportar encuestas:", error);
    return res.status(500).json({
      message: "Error al exportar las encuestas",
      error: error.message,
      payload: null,
    });
  }
};
