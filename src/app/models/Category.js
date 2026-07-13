import Sequelize, { Model } from 'sequelize';

class Category extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        path: Sequelize.STRING,
        // Dentro de Category.js (se houver o campo url)
        url: {
          type: Sequelize.VIRTUAL,
          get() {
            const backendUrl =
              process.env.VITE_BASE_URL || 'http://localhost:3001';
            return `${backendUrl}/category-file/${this.path}`;
          },
        },
      },
      {
        sequelize,
        tableName: 'categories',
      },
    );

    return this;
  }
}

export default Category;
