#!/usr/bin/env bash

echo "Starting Node.js server..."

source "dev.env"

echo "ENV Variables: $(process.env)"
env

# Remove Frozen Lockfile and Remove .next directory
yarn clean:start

if [ "$NODEMON" = "true" ] ; then
  # Debug ENV  => `NODE_DEBUG=true``
  if [ "$NODE_DEBUG" = "true" ]; then
    yarn start:nodemon:debug
  else
    yarn start:nodemon # --dump
  fi
else
  yarn start:node
fi
