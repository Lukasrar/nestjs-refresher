import { Controller, Get } from "@nestjs/common";

@Controller()
export class AppController {
  @Get("/hello")
  hi() {
    return "hi there!";
  }

  @Get("/bye")
  bye() {
    return "bye!";
  }
}
