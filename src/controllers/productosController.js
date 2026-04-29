const controller = {};

controller.list = (req, res) => {
  const search = req.query.search || "";

  req.getConnection((err, conn) => {
    if (err) return res.json(err);

    let query = `
      SELECT cantidad, id_inventario, inventario.nombre_producto, inventario.descripcion_producto,
             categorias.nombre as catNombre, estados.nombre as nombre_estado, ubicaciones.descripcion,
               inventario.categoria_inventario,
               inventario.estado_inventario,
                  inventario.ubicacion_inventario,
  categorias.nombre as catNombre,
  estados.nombre as nombre_estado,
  ubicaciones.descripcion

      FROM inventario
      INNER JOIN categorias ON categorias.id_categoria = inventario.categoria_inventario
      INNER JOIN estados ON estados.id_estado = inventario.estado_inventario
      INNER JOIN ubicaciones ON ubicaciones.id_ubicacion = inventario.ubicacion_inventario
    `;

    // 🔥 Si hay búsqueda, filtramos
    if (search) {
      query += ` WHERE inventario.nombre_producto LIKE ?`;
    }

    query += ` ORDER BY id_inventario ASC`;

    const params = search ? [`%${search}%`] : [];

    conn.query(query, params, (err, productos) => {
      if (err) return res.json(err);

      res.render("productos", {
        productos: productos,
        search: search // para mantener el valor en el input
      });
    });
  });
};

/*controller.save = (req, res) => {
  const data = req.body;
  req.getConnection((err, conn) => {
    conn.query("INSERT INTO inventario set ?", [data], (err, productos) => {
      console.log(productos);
      console.log(err);
      res.redirect("/");
    });
  });
};*/

controller.save = (req, res) => {
  const data = req.body;

  req.getConnection((err, conn) => {
    conn.query("INSERT INTO inventario set ?", [data], (err) => {
      if (err) return res.json(err);

      res.json({ ok: true }); // 🔥 ya no redirige
    });
  });
};

/*controller.delete = (req, res) => {
  const { id } = req.params;
  req.getConnection((err, conn) => {
    conn.query(
      "DELETE FROM inventario WHERE id_inventario = ?",
      [id],
      (err, rows) => {
        res.redirect("/");
      },
    );
  });
};*/

controller.delete = (req, res) => {
  const { id } = req.params;

  req.getConnection((err, conn) => {
    conn.query("DELETE FROM inventario WHERE id_inventario = ?", [id], () => {
      res.json({ ok: true }); // 🔥
    });
  });
};

controller.update = (req, res) => {
  const { id } = req.params;
  req.getConnection((err, conn) => {
    conn.query(
      "SELECT id_inventario,cantidad, inventario.nombre_producto,inventario.descripcion_producto, inventario.categoria_inventario, categorias.nombre as catNombre, estado_inventario, estados.nombre as nombre_estado, ubicacion_inventario, ubicaciones.descripcion FROM inventario INNER JOIN categorias ON categorias.id_categoria = inventario.categoria_inventario INNER JOIN estados ON estados.id_estado = inventario.estado_inventario INNER JOIN ubicaciones ON ubicaciones.id_ubicacion = inventario.ubicacion_inventario WHERE id_inventario = ?",
      [id],
      (err, productos) => {

        res.render("productos_edit", {
          data: productos[0],
        });
      },
    );
  });
};
/*
controller.edit = (req, res) => {
  const { id } = req.params;
  const newProducto = req.body;
  req.getConnection((err, conn) => {
    conn.query(
      "UPDATE inventario set ? WHERE id_inventario = ?",
      [newProducto, id],
      (err, rows) => {
        res.redirect("/");
      },
    );
  });
};*/

controller.edit = (req, res) => {
  const { id } = req.params;
  const newProducto = req.body;

  req.getConnection((err, conn) => {
    conn.query(
      "UPDATE inventario set ? WHERE id_inventario = ?",
      [newProducto, id],
      () => {
        res.json({ ok: true }); // 🔥
      }
    );
  });
};

module.exports = controller;
