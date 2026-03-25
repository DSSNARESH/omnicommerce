// StorageClient stub — blob storage is not used in this frontend-only app
export class StorageClient {
  private bucketName: string;

  constructor(
    bucketName: string,
    _gatewayUrl: string,
    _canisterId: string,
    _projectId: string,
    _agent: unknown,
  ) {
    this.bucketName = bucketName;
  }

  async putFile(_bytes: Uint8Array, _onProgress?: (p: number) => void) {
    return { hash: this.bucketName };
  }

  async getDirectURL(_hash: string): Promise<string> {
    return "";
  }
}
