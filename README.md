<h1>ExpoSQLite + Drizzle</h1>

<h2>Определения</h2>

<p><b>БД (база данных)</b> – это набор таблиц, описывающих ваши модели.</p>
<p><b>СУБД (система управления базами данных)</b> – это множество программ / инструментов, которые управляют базами данных, обеспечивают безопасность и целостность данных, предоставляя методы манипуляции (SQL) над ними (чтение, выборка, уделение и т.д)</p>
<p><b>CRUD</b> – (create, read, update, delete) – основные операции над БД.</p>
<p><b>SQL (Structured Query Language — язык структурированных запросов)</b> – декларативный язык программирования (говорит СУБД что делать а не как это делать), применяемый для создания, модификации и управления данными базе данных, управляемой соответствующей СУБД.</p>
<p><b>Диалект SQL</b> – у каждой СУБД есть своя реализация языка SQL, в основном они не сильно отличаются друг от друга, но различия всё же есть, поэтому их принято называть диалектами (пример: СУБД Microsoft SQL Server использует T-SQL; PostgreSQL - PL/pgSQL; SQLite - SQLite SQL и т.д.).</p>
<p><b>Встраиваемая (embedded) СУБД</b> – это база, которая встраивается прямо в приложение. Она не имеет отдельного процесса сервера — всё управление выполняется внутри самого приложения через библиотеку. БД в этом случает просто файл в ресурсах приложения.</p>
<p><b>SQLite</b> – это встраиваемая СУБД.</p>
<p><b>ORM – (Object-Relational Mapping, объектно-реляционное отображение)</b> – технология которая связывает таблицы базы данных с их объектно-ориентированными представлениями.</p>
<p><b>Миграции</b> — это контролируемые изменения структуры базы данных (таблиц, полей, индексов и связей), которые описываются в виде отдельных шагов (файлов миграции) и применяются последовательно.</p>

<h2>Установка зависимостей</h2>
<p><a href="https://docs.expo.dev/versions/latest/sdk/sqlite/"><b>expo-sqlite</b></a> - это поставщик sqlite в экосистеме expo<br/><code>npx expo install expo-sqlite</code></p>
<p><a href="https://orm.drizzle.team/docs/overview"><b>drizzle-orm</b></a> - обертка ORM над запросами к бд<br/><code>npm i drizzle-orm</code></p>
<p><b>drizzle-kit</b> - это набор командных утилит для работы с бд. Он генерирует и применяет миграции, синхронизирует схему из кода.<br/><code>npm i -D drizzle-kit</code></p>

<p>В проекте также используются следующие библиотеки и плагины:</p>
<ul>
<li><a href="https://docs.expo.dev/router/installation/">expo-router</a> - навигация по приложению</li>
<li><a href="https://callstack.github.io/react-native-paper/">react-native-paper</a> - готовые компоненты UI</li>
<li><a href="https://www.npmjs.com/package/babel-plugin-module-resolver">babel-plugin-module-resolver</a> - import resolver, добавляет ссылки на пути при иморте</li>
</ul>

что бы установить все зависимости достаточно запустить команду <code>npm install</code>

<h2>Настройка файла конфигурации Drizzle</h2>
<p><b>Drizzle config</b> — файл конфигурации, который используется Drizzle Kit и содержит всю информацию о подключении к базе данных, папке миграции и файлах схемы. </p>
<p>Создайте файл <code>drizzle.config.ts</code> в корне проекта, и добавьте следующий код:</p>
<code>
import { defineConfig } from 'drizzle-kit';<br/>
export default defineConfig({</br>
dialect: 'sqlite',</br>
driver: 'expo',</br>
schema: './src/shared/db/schema.ts', (1)</br>
out: './drizzle', (2)</br>
});
</code>
<p>(1) - схема, где будут описаны классы</br>
(2) - выходная папка, куда будут помещены сгенерированные файлы миграции
</p>
<h2>Настройка конфигурации Metro</h2>
<p>Создать файл metro.config.jsв корневой папке и добавьте внутрь этот код:</p>
<code>
const { getDefaultConfig } = require('expo/metro-config');</br>

/** @type {import('expo/metro-config').MetroConfig} */</br>
const config = getDefaultConfig(__dirname);</br>
config.resolver.sourceExts.push('sql'); (1)</br>
module.exports = config;
</code>
<p>(2) - добавление поддержки файлов sql</p>
<h2>Генерация таблиц (через описание сущностей)</h2>
<p>В проекте две сущности: <i>User</i> и <i>Task</i></p>
<p>Соответственно в базе данных будут две таблицы: <i>users</i> и <i>tasks</i></p>
<h3>User (см. src/shared/db/schema.ts)</h3>
<table border>
<tr>
<th>поле</th>
<th>тип</th>
<th>описание</th>
<th>код</th>
</tr>
<tr>
<td>id</td>
<td>number</td>
<td>первичный ключ / автоинкремент</td>
<td><code>integer("id").primaryKey({ autoIncrement: true })</code></td>
</tr>
<tr>
<td>name</td>
<td>string</td>
<td>not null</td>
<td><code>text("name").notNull()</code></td>
</tr>
<tr>
<td>email</td>
<td>string</td>
<td>not null, unique</td>
<td><code>text("email").notNull().unique()</code></td>
</tr>
<tr>
<td>role</td>
<td>string</td>
<td>одно из представленых строковых значений</td>
<td><code>text("role", {
    enum: ["developer", "tester", "manager", "other"],
  }).notNull()</code></td>
</tr>
</table>
<h3>Task (см. src/shared/db/schema.ts)</h3>
<table border>
<tr>
<th>поле</th>
<th>тип</th>
<th>описание</th>
<th>код</th>
</tr>
<tr>
<td>id</td>
<td>number</td>
<td>первичный ключ / автоинкремент</td>
<td><code>integer("id").primaryKey({ autoIncrement: true })</code></td>
</tr>
<tr>
<tr>
<td>userId</td>
<td>number</td>
<td>внешний ключ</td>
<td><code>integer("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" })</code></td>
</tr>
<td>title</td>
<td>string</td>
<td>not null</td>
<td><code>text("title").notNull()</code></td>
</tr>
<td>description</td>
<td>string</td>
<td>not null</td>
<td><code>text("description").notNull()</code></td>
</tr>
<tr>
<td>status</td>
<td>string</td>
<td>одно из представленных строковых значений</td>
<td><code>text("status", { enum: ["todo", "in_progress", "done", "blocked"] })
    .default("todo")
    .notNull()</code></td>
</tr>
<tr>
<td>priority</td>
<td>number</td>
<td>приоритет задачи</td>
<td><code>integer("priority").default(3).notNull()</code></td>
</tr>
</table>
<p>для генерации первой миграции используется команда: <code>npx drizzle-kit generate</code></p>