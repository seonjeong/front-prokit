import fs from 'fs';
import path from 'path';

const generateType = 'mocks';

const generate = (name, endpoint) => {
  if (!name) throw new Error('You must include a component name');

  const dir = path.resolve(`./src/${generateType}/msw/handlers/`, `./${name}/`);

  if (fs.existsSync(dir)) throw new Error('A component with that name already exists');

  fs.mkdirSync(dir);

  function wirteFileErrorHandler(err) {
    if (err) throw err;
  }

  const componentDir = path.resolve(`./src/services/.generate/${generateType}/`);

  fs.readdir(componentDir, (err, filelist) => {
    filelist.forEach(async (file) => {
      let filename = file;
      filename = filename.replace(/\.js$/, '.ts');
      const { component } = await import(path.resolve(componentDir, file));

      const content = component(name, endpoint);

      fs.writeFile(`${dir}/${filename}`, content, wirteFileErrorHandler);
    });
  });
};

export default generate;
