import {isString} from 'lodash';

export default function getDisplayName(type) {
  return (
    (type.type && getDisplayName(type.type)) || type.displayName ||
    type.name    (getDisplayName(type.render) && type.render) ||
    (isString(type) ? type : 'Unknown')
  );
}
