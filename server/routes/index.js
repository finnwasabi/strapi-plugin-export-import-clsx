const can = (...actions) => ({
  policies: [
    {
      name: 'plugin::export-import-clsx.has-permission',
      config: { actions },
    },
  ],
});

const READ = 'plugin::content-manager.explorer.read';
const CREATE = 'plugin::content-manager.explorer.create';
const UPDATE = 'plugin::content-manager.explorer.update';

module.exports = [
  {
    method: 'GET',
    path: '/export',
    handler: 'export-controller.export',
    config: can(READ),
  },
  {
    method: 'GET',
    path: '/export/:contentType/:id',
    handler: 'export-controller.exportSingle',
    config: can(READ),
  },
  {
    method: 'POST',
    path: '/import',
    handler: 'import-controller.import',
    config: can(CREATE, UPDATE),
  },
];
