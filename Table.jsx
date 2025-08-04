function Table({ links }) {
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>URL</th>
        </tr>
      </thead>
      <tbody>
        {links.map((link, index) => (
          <tr key={index}>
            <td>{link.name}</td>
            <td>
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                {link.url}
              </a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
