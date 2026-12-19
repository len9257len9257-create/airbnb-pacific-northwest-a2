export default {
  stories: ['../src/**/*.stories.jsx'],
  framework: '@storybook/react-vite',
  staticDirs: [{ from: '../public/stays', to: '/stays' }],
  core: { disableTelemetry: true }
}
