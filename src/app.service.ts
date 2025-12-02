import { Injectable } from "@nestjs/common";


@Injectable()
export class AppService{
  getMessage(){
    return "hello this is my first nest api"
  }
}