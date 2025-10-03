import { CodegenConfig } from '@graphql-codegen/cli';
// import {CodegenConfig} from "@graphql-codegen/cli/typings/config";

//   documents: ['src/**/*.{ts, tsx}']  as any[],

const config: CodegenConfig = {
  schema: "http://localhost:9000/graphql",
  // this assumes that all your source files are in a top-level `src/` directory - you might need to adjust this to your file structure
  documents: ['src/**/*.{ts, tsx}'],
  generates: {
    './src/__generated__/': {
      preset: 'client',
      plugins: [],
      presetConfig: {
        gqlTagName: 'gql',
      }
    }
  },
  ignoreNoDocuments: true,
} as any;

export default config;