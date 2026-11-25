#!/bin/bash
tmux new-session -d -s freddie_server 'npm run shared:build && npm run server:build && npm run server:start'
