import React from 'react';
import {renderToString} from 'react-dom/server';
import App from './App';
import {business,demo,siteUrl} from './config';
export const render = () => renderToString(<App/>);
export {business,demo,siteUrl};
