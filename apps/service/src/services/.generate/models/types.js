const component = (name, endpoint) => {
  name = name.toUpperCase();

  return `${Object.entries(endpoint)
    .map(([key, value]) => {
      const upperKey = key.charAt(0).toUpperCase() + key.slice(1);
      return `////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// ${upperKey} ////////////////////

export interface ${upperKey}Params {
  [key: string]: unknown;
}
export interface ${upperKey}Query {
  [key: string]: unknown;
}
export interface ${upperKey}Body {
  [key: string]: unknown;
}
export interface ${upperKey}RequestDto {
  params?: ${upperKey}Params;
  query?: ${upperKey}Query;
  body?: ${upperKey}Body;
}

export interface ${upperKey}ResponseDto {}

export interface ${upperKey}Model {}

//// ${upperKey} -- /////////////////

`;
    })
    .join('')}`;
};

export { component };
