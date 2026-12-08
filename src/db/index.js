require('dotenv').config()
import Sequelize from 'sequelize'
import RegisterUserModels from './models/users'

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {
    host: process.env.DB_HOST,
    dialect: process.env.DB_TYPE,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    },
    storage: process.env.DB_PATH
  });

export const {
  User,
  UserType,
  Role,
  PhoneNumber,
  Action,
  Image,
  ImageType,
  UserHasRole,
  UserHasType,
  RolePerformsAction
} = RegisterUserModels(sequelize)

export default sequelize