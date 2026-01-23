const component = (name, endpoint) => `export const endpoint = {${Object.entries(endpoint)
  .map(([key, value]) => {
    return `
  ${key}: "${value}"`;
  })
  .join(',')}
};
`;

export { component };
