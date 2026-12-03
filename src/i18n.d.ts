type OwnStrings = typeof import('./content/i18n/en.json');

declare namespace StarlightApp {
  interface I18n extends OwnStrings {}
}
