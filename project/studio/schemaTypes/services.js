const service = {
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    {name: 'title', title: 'Service Title', type: 'string'},
    {name: 'icon', title: 'Icon Symbol (e.g. ◈)', type: 'string'},
    {name: 'description', title: 'Description', type: 'text', rows: 3},
    {name: 'order', title: 'Display Order', type: 'number'},
  ],
}
export default service