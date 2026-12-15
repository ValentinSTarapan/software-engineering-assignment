#!/bin/bash
tmux new-session -d -s freddie_client 'npm run shared:build && npm run client:build && npm run client:start'
