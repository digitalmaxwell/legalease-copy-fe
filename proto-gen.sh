#!/bin/bash
rm -rf ./src/utils/api/protos
mkdir -p ./src/utils/api/protos
protoc -I=../monorepo/proto/ ../monorepo/proto/*.proto \
  --plugin=protoc-gen-grpc-web=./node_modules/.bin/protoc-gen-grpc-web \
  --js_out=import_style=commonjs:./src/utils/api/protos \
  --grpc-web_out=import_style=typescript,mode=grpcwebtext:./src/utils/api/protos