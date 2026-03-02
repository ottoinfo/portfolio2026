#!/usr/bin/env bash

echo -e "\nYou are gonna to build Easel in Production Mode ( locally )"
echo -e "- Please RUN this inside your docker container\n- This will take 10-15+ minutes"

read -p "Are you doing a REBUILD [y/n]?  " rebuild


if [ "y" = "$rebuild" ]; then
  NODE_ENV=production yarn next build && NODE_ENV=production APP_ENV=local yarn start
else
  NODE_ENV=production APP_ENV=local yarn next build --profile --debug && NODE_ENV=production APP_ENV=local yarn start
fi
