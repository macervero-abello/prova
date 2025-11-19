import { Component, Signal, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private _styleVisualization: WritableSignal<boolean>;

  private _imgSrc: Signal<string>;
  private _myStyles: WritableSignal<string>;
  private _myObjStyles: WritableSignal<Record<string, any>>;

  private _imgSize: WritableSignal<number>;

  private _myClasses: WritableSignal<string>;
  private _myClassesAsArray: WritableSignal<string[]>;
  private _myClassesConditional: WritableSignal<Record<string, any>>;

  constructor() {
    this._styleVisualization = signal<boolean>(true);

    this._imgSrc = signal<string>("img/versailles.jpg").asReadonly();
    this._myStyles = signal<string>("width: 512px; padding: 5px; border: #24b1bf 5px solid");
    this._myObjStyles = signal<Record<string, any>>({
      'width': '512px',
      'padding': '5px',
      'border': '#24b1bf 5px solid'
    });

    this._imgSize = signal(512);

    this._myClasses = signal("myBasicImage myHighlightedImage");
    this._myClassesAsArray = signal(["myBasicImage", "myHighlightedImage"]);
    this._myClassesConditional = signal({
      myBasicImage: true,
      myHighlightedImage: true
    });
  }

  get styleVisualization(): Signal<boolean> {
    return this._styleVisualization;
  }

  get imgSrc(): Signal<string> {
    return this._imgSrc;
  }

  get myStyles(): Signal<string> {
    return this._myStyles.asReadonly();
  }

  get myObjStyles(): Signal<Record<string, any>> {
    return this._myObjStyles.asReadonly();
  }

  get imgSize(): Signal<number> {
    return this._imgSize.asReadonly();
  }

  get myClasses(): Signal<string> {
    return this._myClasses.asReadonly();
  }

  get myClassesAsArray(): Signal<string[]> {
    return this._myClassesAsArray.asReadonly();
  }

  get myClassesConditional(): Signal<Record<string, any>> {
    return this._myClassesConditional.asReadonly();
  }

  public onStyleBindingClicked(): void {
    this._styleVisualization.set(true);
  }

  public onClassBindingClicked(): void {
    this._styleVisualization.set(false);
  }

  public onCircleClicked(): void {
    this._myStyles.set("width: 512px; padding: 5px; border: #24b1bf 5px solid; border-radius: 50%;");
    this._myClasses.set("myBasicImage myHighlightedImage myImageGeometry");
  }

  public onRectClicked(): void {
    this._myStyles.set("width: 512px; padding: 5px; border: #24b1bf 5px solid; border-radius: 0%;");
    this._myClasses.set("myBasicImage myHighlightedImage");
  }

  public onSizeClicked(): void {
    let size = Math.floor(Math.random() * 2049);
    if(size < 64) size = 64;

    this._imgSize.set(size);
  }

  public onFramedClicked(): void {
    console.log("FRAMED");
    this._myClassesConditional.set({
      myBasicImage: true,
      myHighlightedImage: true
    });
  }

  public onUnframedClicked(): void {
    console.log("UNFRAMED");
    this._myClassesConditional.set({
      myBasicImage: true,
      myHighlightedImage: false
    });
  }
}
