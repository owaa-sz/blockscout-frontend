// SPDX-License-Identifier: LicenseRef-Blockscout

import { chakra } from '@chakra-ui/react';
import { route } from 'nextjs-routes';
import React from 'react';

import config from 'src/config';
import SpriteIcon from 'src/sprite/SpriteIcon';

import { useColorModeValue } from 'src/toolkit/chakra/color-mode';
import { Image } from 'src/toolkit/chakra/image';

import { INVERT_FILTER } from './consts';

const LogoFallback = () => {
  return (
    <SpriteIcon
      name="networks/logo-placeholder"
      width="120px"
      height="24px"
      color={{ base: 'blue.600', _dark: 'white' }}
      aria-label="Network logo placeholder"
    />
  );
};

type Props = {
  className?: string;
  isFullWidth?: boolean;
};

const NetworkLogo = ({ className, isFullWidth = false }: Props) => {

  const logoSrc = useColorModeValue(config.chain.logo.default, config.chain.logo.dark || config.chain.logo.default);

  return (
    <chakra.a
      className={ className }
      display={ isFullWidth ? 'block' : undefined }
      href={ route({ pathname: '/' }) }
      aria-label="Link to main page"
      w={ isFullWidth ? '100%' : undefined }
    >
      <Image
        h={ isFullWidth ? 'auto' : '24px' }
        skeletonWidth={ isFullWidth ? '100%' : '120px' }
        src={ logoSrc }
        alt={ `${ config.chain.name } network logo` }
        fallback={ <LogoFallback/> }
        filter={{ _dark: !config.chain.logo.dark ? INVERT_FILTER : undefined }}
        objectFit="contain"
        objectPosition="left"
        w={ isFullWidth ? '100%' : undefined }
      />
    </chakra.a>
  );
};

export default React.memo(chakra(NetworkLogo));
