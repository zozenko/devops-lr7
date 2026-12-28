.DEFAULT_GOAL := help
.PHONY: help up down restart ps logs password test-node releases rollback

help:
	$(info make up            - build and start Jenkins and nginx)
	$(info make down          - stop containers, keep data)
	$(info make restart       - restart containers)
	$(info make ps            - show container status)
	$(info make logs          - follow logs, Ctrl+C to exit)
	$(info make password      - show initial Jenkins password)
	$(info make test-node     - check Node.js inside Jenkins)
	$(info make releases      - list releases and the current one)
	$(info make rollback v=12 - switch the site to release 12)
	@docker compose version

up:
	docker compose up -d --build

down:
	docker compose down

restart:
	docker compose restart

ps:
	docker compose ps

logs:
	docker compose logs -f

password:
	docker compose exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword

test-node:
	docker compose exec jenkins node -v

releases:
	docker compose exec jenkins ls -l /srv/site /srv/site/releases

rollback:
	$(if $(v),,$(error Usage: make rollback v=12))
	docker compose exec jenkins sh -c "cd /srv/site && test -d releases/$(v) && ln -sfn releases/$(v) current.tmp && mv -Tf current.tmp current"
