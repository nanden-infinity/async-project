export default {
  plugins: {
    'postcss-import': {},
    'postcss-simple-vars': {
      variables: () => {
        const spacing = '16px';
        const base = '8px';

        return {
          primary: '#fff',
          green: '#28a745',
          amarelo: '#ffed4a',
          black: '#2d2d17',
          spacing,
          mx: 'auto 20px',
          base,
          // variáveis calculadas
          spacingLg: `calc(${spacing} * 2)`,
        };
  }
  },
    'postcss-custom-selectors': {},
    'postcss-nested': {},
    'postcss-custom-media': {},
    autoprefixer: {},
  },
};
