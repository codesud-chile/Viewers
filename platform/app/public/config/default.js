/** @type {AppTypes.Config} */
window.config = {
  routerBasename: null,
  showStudyList: false,
  extensions: [],
  modes: [],
  whiteLabeling: {
    createLogoComponentFn: React =>
      React.createElement(
        'a',
        {
          target: '_blank',
          rel: 'noopener noreferrer',
          className: 'text-white underline',
          href: 'http://codesud.cl',
        },
        React.createElement('img', {
          src: './logo_white.png',
          className: 'w-40 h-40',
          alt: 'CODESUD CHILE',
        })
      ),
  },
  investigationalUseDialog: {
    option: 'never',
  },
  // below flag is for performance reasons, but it might not work for all servers
  showWarningMessageForCrossOrigin: false,
  showCPUFallbackMessage: false,
  showLoadingIndicator: false,
  strictZSpacingForVolumeViewport: false,
  // Disable all tools and settings on mobile devices (screen width < 768px)
  disableAllToolsOnMobile: true,
  defaultDataSourceName: 'dicomweb',
  dataSources: [
    {
      namespace: '@ohif/extension-default.dataSourcesModule.dicomweb',
      sourceName: 'dicomweb',
      configuration: {
        friendlyName: 'CODESUD Server',
        name: 'CODESUD',
        wadoUriRoot: 'https://imared.codesud.cl/dcm4chee-arc/aets/IMARED/wado',
        qidoRoot: 'https://imared.codesud.cl/dcm4chee-arc/aets/IMARED/rs',
        wadoRoot: 'https://imared.codesud.cl/dcm4chee-arc/aets/IMARED/rs',
        qidoSupportsIncludeField: true,
        imageRendering: 'wadors',
        enableStudyLazyLoad: true,
        thumbnailRendering: 'wadors',
        requestOptions: {
          auth: 'admin:admin',
        },
        dicomUploadEnabled: true,
        singlepart: 'pdf,video',
        // whether the data source should use retrieveBulkData to grab metadata,
        // and in case of relative path, what would it be relative to, options
        // are in the series level or study level (some servers like series some study)
        bulkDataURI: {
          enabled: true,
        },
        omitQuotationForMultipartRequest: true,
      },
    },
    {
      namespace: '@ohif/extension-default.dataSourcesModule.dicomjson',
      sourceName: 'dicomjson',
      configuration: {
        friendlyName: 'dicom json',
        name: 'json',
      },
    },
    {
      namespace: '@ohif/extension-default.dataSourcesModule.dicomlocal',
      sourceName: 'dicomlocal',
      configuration: {
        friendlyName: 'dicom local',
      },
    },
  ],
  studyListFunctionsEnabled: true,
};
