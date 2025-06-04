#!/bin/bash
rm -rf ./src/utils/api/protos
mkdir -p ./src/utils/api/protos
npx protoc -I=../monorepo/proto/ ../monorepo/proto/*.proto \
  -I=../monorepo/googleapis/ ../monorepo/googleapis/google/type/decimal.proto \
  -I=../monorepo/proto/messages/ ../monorepo/proto/messages/*.proto \
  --plugin=protoc-gen-grpc-web=./node_modules/.bin/protoc-gen-grpc-web \
  --js_out=import_style=commonjs:./src/utils/api/protos \
  --grpc-web_out=import_style=typescript,mode=grpcwebtext:./src/utils/api/protos
