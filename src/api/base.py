import httpx
from typing import Dict, Any, Optional
from ..config.settings import settings


class AliyunAPIClient:
    def __init__(self, service: str, version: str):
        self.service = service
        self.version = version
        self.access_key_id = settings.aliyun_access_key_id
        self.access_key_secret = settings.aliyun_access_key_secret
        self.region = settings.aliyun_region
        self.base_url = f"https://{self.service}.{self.region}.aliyuncs.com"
        self.client = httpx.AsyncClient(timeout=30.0)

    async def _make_request(
        self,
        method: str,
        action: str,
        params: Optional[Dict[str, Any]] = None,
        data: Optional[Dict[str, Any]] = None,
    ) -> Dict[str, Any]:
        request_params = {
            "Action": action,
            "Version": self.version,
            "Format": "JSON",
            "AccessKeyId": self.access_key_id,
            "SignatureMethod": "HMAC-SHA1",
            "SignatureVersion": "1.0",
            "SignatureNonce": self._generate_nonce(),
            "Timestamp": self._generate_timestamp(),
        }

        if params:
            request_params.update(params)

        request_params["Signature"] = self._sign_request(method, request_params)

        response = await self.client.request(
            method=method,
            url=self.base_url,
            params=request_params,
            json=data,
        )
        response.raise_for_status()
        return response.json()

    def _generate_nonce(self) -> str:
        import uuid
        return str(uuid.uuid4())

    def _generate_timestamp(self) -> str:
        from datetime import datetime
        return datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ")

    def _sign_request(self, method: str, params: Dict[str, Any]) -> str:
        import hmac
        import hashlib
        import base64
        from urllib.parse import quote

        sorted_params = sorted(params.items())
        canonicalized_query_string = "&".join([f"{quote(k, safe='~')}={quote(v, safe='~')}" for k, v in sorted_params])

        string_to_sign = f"{method}&%2F&{quote(canonicalized_query_string, safe='~')}"

        key = f"{self.access_key_secret}&"
        h = hmac.new(key.encode("utf-8"), string_to_sign.encode("utf-8"), hashlib.sha1)
        signature = base64.b64encode(h.digest()).decode("utf-8")
        return signature

    async def close(self):
        await self.client.aclose()
