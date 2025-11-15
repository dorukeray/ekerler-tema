;(function ($, w) {
	'use strict';
	if (!w.jQuery) {
		throw 'IdeaApp: jQuery not found';
	}
	w.IdeaTheme = {

		init: function () {
			IdeaTheme.navigationMenu.init();
			IdeaTheme.cart.init();
			this.eventListener();
			this.afterInit();
		},

		afterInit: function () {
			this.cart.updateCartContainer();
			this.initLazyLoad();
			if (this[IdeaApp.helpers.getRouteGroup()] !== undefined) {
				this[IdeaApp.helpers.getRouteGroup()].init();
			}
			this.login.init();
            this.bannerTitle();
            this.brandsCarousel('.brands-list');
			this.blogSlider(".blog-container .blog-content");
			this.initSlider(".home-products .products-content");
			this.carouselTab(".list-tab");
            this.entrySlider('#entry-slider > div');
			//this.countDown.init();
		},

        entrySlider: function (element) {
            if ($(element).length == 0) {
                return;
            }
            $(element).not('.slick-initialized').slick({
                slidesToShow: 1,
                slidesToScroll: 1,
                infinite: false,
                autoplay : false,
                autoplaySpeed : 6000,
                arrows : true,
                dots: false,
                swipe: true,
                speed : 300,
                fade : true,
                prevArrow: `
                    <button type="button" class="slick-prev" aria-label="Previous">
                        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                            <path d="M22.2848 7L12 18L22.2848 29L24 27.1669L15.4279 18L24 8.83312L22.2848 7Z" fill="#2E3A59"/>
                        </svg>
                    </button>
                `,
                nextArrow: `
                    <button type="button" class="slick-next" aria-label="Next">
                        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                            <path d="M13.7152 29L24 18L13.7152 7L12 8.83312L20.5721 18L12 27.1669L13.7152 29Z" fill="#2E3A59"/>
                        </svg>
                    </button>
                `,
                responsive: [
                    {
                        breakpoint: 1099,
                        settings: {
                            arrows: false,
                            dots: true
                        }
                    }
                ]
            });
            $(element).on('afterChange', function(event, slick, currentSlide){
                if((slick.$slides.length - slick.options.slidesToShow) <= currentSlide){
                    $(element).slick('slickPause');
                    setTimeout(function(){
                        $(element).slick('slickGoTo',0);
                        $(element).slick('slickPlay');
                    }, $(element).slick('slickGetOption', 'autoplaySpeed'));
                }
            });
        },

		initLazyLoad: function () {
			if (typeof lazyload != 'function') {
				return;
			}
			if ($('.tabbed-midblocks-container').length > 0) {
				$( document ).ajaxComplete(function( event, xhr, settings ) {
					if(settings.url == '/tabli-vitrin'){
						lazyload();
					}
				});
			} else {
				lazyload();
			}
		},
        brandsCarousel: function(element) {
            brands.forEach(function(item, index) {
                var output = '<div class="brands-item col-auto" data-id="'+ item.id +'">';
                    output += '<a href="'+ item.link +'">';
                    output += '<div><img src="'+ item.logo_path +'"></div>';
                    output += '</a>';
                    output += '</div>';
                $(element).append(output);
            });
            $(element).slick({
                autoplay: true,
                autoplaySpeed: 2000,
                arrows: true,
                dots: false,
                infinite: false,
                speed: 300,
                slidesToShow: 6,
                slidesToScroll: 6,
                prevArrow: '<button type="button" class="slick-prev" aria-label="Previous"><i class="fas fa-angle-left"></i></button>',
                nextArrow: '<button type="button" class="slick-next" aria-label="Next"><i class="fas fa-angle-right"></i></button>',
                responsive: [
                    {
                        breakpoint: 991,
                        settings: {
                            arrows: false,
                            dots: false,
                            slidesToShow: 4,
                            slidesToScroll: 4
                        }
                    },
                    {
                        breakpoint: 767,
                        settings: {
                            arrows: false,
                            dots: false,
                            slidesToShow: 3,
                            slidesToScroll: 3
                        }
                    },
                    {
                        breakpoint: 575,
                        settings: {
                            arrows: false,
                            dots: false,
                            slidesToShow: 2,
                            slidesToScroll: 2
                        }
                    }
                ]
            });
        },
        ideaExport: {
			customSelectClass : 'custom-export-select',
		
			init: function() {
				this.getVariables();
				this.buildHtml();
				this.addLanguageCode();
				this.eventListener();
			},
		
			getVariables: function() {
				this.selectedLanguage = exportVariables.selected.language;
				this.selectedCountry = exportVariables.selected.country;
				this.selectedCurrency = exportVariables.selected.currency;
			},
		
			addLanguageCode: function() {
				$('body').addClass(this.selectedLanguage);
			},
		
			buildHtml: function() {
				var output = '<div id="custom-export">';
				output += '<a data-fancybox data-src="#custom-export-content" href="javascript:void(0);"><i class="fas fa-globe"></i></a>';
				output += '<div id="custom-export-content" class="custom-export-content">';
				output += '<div class="custom-export-title">{{ theme.settings.language_options }}</div>';
				output += '<div class="custom-export-select select-language">'+ this.buildLanguages() +'</div>';
				output += '<div class="custom-export-title">{{ theme.settings.currency_options }}</div>';
				output += '<div class="custom-export-select select-currency">'+ this.buildCurrencies() +'</div>';
				output += '</div>';
				output += '</div>';
				$('.user-menu').before(output);
			},
		
			getSelectedLanguage: function() {
				var languages = exportVariables.languages;
				for (var i in languages) {
					if(this.selectedLanguage == languages[i].language_code) {
						var output = '<span class="flag flag-'+ languages[i].country_code +'"></span><span>'+ languages[i].language_name +'</span>';
						return output;
					}
				}
			},
		
			buildLanguages: function() {
				var languageList = exportVariables.languages;
				var output = '<a href="javascript:void(0);" class="select-open">'+ this.getSelectedLanguage() +'</a>';
				output += '<div class="select-content">';
				for (var i = 0;i<languageList.length;i++) {
					output += '<a href="javascript:void(0);" data-language-code="'+ languageList[i].language_code +'" data-language-name="'+ languageList[i].language_name +'"><span class="flag flag-'+ languageList[i].country_code +'"></span><span>'+ languageList[i].language_name +'</span></a>';
				}
				output += '</div>';
				return output;
			},
		
			buildCurrencies: function() {
				var currencyList = new Set(exportVariables.currencies);
				var output = '<a href="javascript:void(0);" class="select-open">'+ this.selectedCurrency +'</a>';
				output += '<div class="select-content">';
				currencyList.forEach(function(currency) {
					output += '<a href="javascript:void(0);" data-currency="'+ currency +'"><span>'+ currency +'</span></a>';
				});
				output += '</div>';
				return output;
			},
		
			toggleSelect: function(element) {
				var parentElement = element.parents('.' + this.customSelectClass);
				if(parentElement.hasClass('active')) {
					$('.' + this.customSelectClass + '.active').removeClass('active').find('.select-content').hide();
				} else {
					$('.' + this.customSelectClass + '.active').removeClass('active').find('.select-content').hide();
					parentElement.addClass('active').find('.select-content').show();
				}
			},
		
			changeSelect: function(element) {
				var parentElement = element.parents('.' + this.customSelectClass);
				parentElement.find('> a').remove();
				parentElement.prepend(element.clone());
				this.toggleSelect(element);
				if(parentElement.hasClass('select-language')) {
					IdeaExportApp.changeLanguage(element.attr('data-language-code'));
					IdeaExportApp.refreshForLanguage(element.attr('data-language-code'));
				} else if (parentElement.hasClass('select-currency')) {
					IdeaExportApp.changeCurrency(element.attr('data-currency'));
					IdeaExportApp.refreshPage();
				}
			},
		
			eventListener: function() {
				var self = this;
				$(document).on('click tap', '.' + this.customSelectClass + ' > a', function(event) {
					self.toggleSelect($(this));
					event.stopPropagation();
				});
				$(document).on('click tap', '.select-content > a', function() {
					self.changeSelect($(this));
				});
				$(document).on('click tap', function() {
					$('.' + self.customSelectClass + '.active').removeClass('active').find('.select-content').hide();
				});
			}
		},
        
		blogSlider: function (element) {
			if ($(element).length == 0) {
				return;
			}
			$(element).slick({
				autoplay: true,
				autoplaySpeed: 6000,
				arrows: true,
				infinite: false,
				speed: 300,
				slidesToShow: 2,
                slidesToScroll: 2,
                appendArrows: ".blog-header",
				prevArrow: '<button type="button" class="slick-prev" aria-label="Previous"><i class="fas fa-angle-left"></i></button>',
				nextArrow: '<button type="button" class="slick-next" aria-label="Next"><i class="fas fa-angle-right"></i></button>',
				responsive: [
					{
						breakpoint: 991,
						settings: {
							slidesToShow: 2,
							slidesToScroll: 2,
							dots: true,
							arrows: false
						}
					},
					{
						breakpoint: 767,
						settings: {
							slidesToShow: 2,
							slidesToScroll: 2,
							dots: true,
							arrows: false
						}
					},
					{
						breakpoint: 575,
						settings: {
							slidesToShow: 2,
							slidesToScroll: 2,
							dots: true,
							arrows: false
						}
					}
				]
			});
			$(element).on('afterChange', function(event, slick, currentSlide) {
				if((slick.$slides.length - slick.options.slidesToShow) <= currentSlide) {
					$(element).slick('slickGoTo', 0);
				}
			});
		},
		initSlider: function (element) {
			if ($(element).length == 0) {
				return;
			}
			$(element).slick({
				autoplay: true,
				autoplaySpeed: 6000,
				arrows: true,
				infinite: false,
				speed: 300,
				slidesToShow: 4,
				slidesToScroll: 4,
				prevArrow: '<button type="button" class="slick-prev" aria-label="Previous"><i class="fas fa-angle-left"></i></button>',
				nextArrow: '<button type="button" class="slick-next" aria-label="Next"><i class="fas fa-angle-right"></i></button>',
				responsive: [
					{
						breakpoint: 991,
						settings: {
							slidesToShow: 3,
							slidesToScroll: 3,
							dots: true,
							arrows: false
						}
					},
					{
						breakpoint: 767,
						settings: {
							slidesToShow: 2,
							slidesToScroll: 2,
							dots: true,
							arrows: false
						}
					},
					{
						breakpoint: 575,
						settings: {
							slidesToShow: 2,
							slidesToScroll: 2,
							dots: true,
							arrows: false
						}
					}
				]
			});
			$(element).on('afterChange', function(event, slick, currentSlide) {
				if((slick.$slides.length - slick.options.slidesToShow) <= currentSlide) {
					$(element).slick('slickGoTo', 0);
				}
			});
		},
		carouselTab: function(element) {
            var self = this;
            var firstTab = $(element).find('[data-tab-content="1"] .products-content');
            IdeaApp.plugins.tab(element,function() {
                
                firstTab.on('afterChange', function(event, slick, currentSlide) {
                    if((slick.slides.length - slick.options.slidesToShow) <= currentSlide) {
                        firstTab.slick('slickGoTo', 0);
                    }
                });
            }, function() {
                var content = $(this).attr('data-tab-index');				
                var clickedElement = $(element).find('[data-tab-content="' + content + '"] .products-content');
                if(clickedElement.hasClass('slick-initialized')) {
                    return;
                }
                
                clickedElement.on('afterChange', function(event, slick, currentSlide) {
                    if((slick.slides.length - slick.options.slidesToShow) <= currentSlide) {
                        clickedElement.slick('slickGoTo', 0);
                    }
                });
            });
        },
        
		bannerTitle: function() {
			$('[data-selector="banner-title"] .banner').each(function() {
				if($(this).find('.banner-title-img').length > 0) {
					return;
				}
				var elementImg = $(this).find('img');
				elementImg.wrap('<div class="banner-title-img"></div>');
				elementImg.parent().after('<div class="banner-title-text">'+ elementImg.attr('alt') +'</div>');
			});
		},

		scrollTop: function () {
			$("html, body").animate({scrollTop: 0}, 400);
		},

		scrollToggle: function (element) {
			if (element.scrollTop() > 200) {
				$("#scroll-top").stop().fadeIn();
			} else {
				$("#scroll-top").stop().fadeOut();
			}
		},
		
		login: {
			init: function () {
				this.eventListener();
				this.validateLoginForm();
			},

			validateLoginForm: function () {
				var form = '[data-selector="login-panel"]';
				$(form).validate({
					errorElement: "div",
					validClass: 'validate',
					errorClass: 'validate-error',
					rules: {
						email: {
							required: true,
							email: true,
							maxlength: 255
						},
						pass: {
							required: true,
							minlength: 2,
							maxlength: 255
						},
					},
					messages: {
						email: {
							required: "Lüften " + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="email"]', 'placeholder') + " giriniz.",
							email: "" + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="email"]', 'placeholder') + " uygun formatta olmalıdır.",
							maxlength: "" + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="email"]', 'placeholder') + " en fazla 255 karakter olmalıdır."
						},
						pass: {
							required: "Lütfen " + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="pass"]', 'placeholder') + " giriniz.",
							minlength: "" + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="pass"]', 'placeholder') + " en az 2 karakter olmalıdır.",
							maxlength: "" + IdeaApp.helpers.getFormValidateMessage(form + ' input[name="pass"]', 'placeholder') + " en fazla 255 karakter olmalıdır."
						}
					},
					errorPlacement: function (error, element) {
						element.parents('.user-menu-input').append(error);
					}
				});

				$.validator.addMethod('email', function (email) {
					return IdeaApp.helpers.checkEmail(email);
				});
			},

			eventListener: function () {
				$(document).on('click', '[data-selector="login-panel-button"]', function () {
					var memberLoginForm = $('[data-selector="login-panel"]');
					if (memberLoginForm.valid()) {
						$(this).addClass('btn-loading');
					}
				});
			}
		},

		
		cart: {
			init: function () {
				this.updateCartContainer();
				this.overrideListeners();
			},

			updateCartContainer: function () {
				this.cartContent();
				$('[data-selector="cart-item-count"]').html(IdeaCart.itemCount);
				$('[data-selector="cart-total-price"]').html(IdeaApp.helpers.formatMoney(IdeaCart.totalPrice) + ' ' + mainCurrency);
			},
			cartContent: function () {
				var items = IdeaCart.items;
				if (items.length > 0) {
					var output = '<div class="cart-content-title">{{ theme.settings.cart_popup_title }}</div>';
					output += '<div class="cart-content-subtitle">{{ theme.settings.cart_popup_subtitle_1 }} ' + IdeaCart.itemCount + '{{ theme.settings.cart_popup_subtitle_2 }} {{ theme.settings.cart_popup_subtitle_3 }}.</div>';
					output += '<div class="cart-list">';
					for (var i = 0; i < items.length; i++) {
						output += '<div class="cart-list-item">';
						if (items[i].product.imageUrl == "") {
							output += '<div class="cart-list-item-image"><span class="cart-nopicture"></span></div>';
						} else {
							output += '<div class="cart-list-item-image"><img src="' + items[i].product.imageUrl + '"></div>';
						}
						output += '<div class="cart-list-item-content">';
						output += '<a class="cart-list-item-title" href="' + items[i].product.url + '">' + items[i].product.fullName + '</a>';
						if(items[i].product.brandName !== null) {
							output += '<a class="cart-list-item-brand" href="' + items[i].product.brandUrl + '">' + items[i].product.brandName + '</a>';
						}
						output += '<div class="cart-list-item-price"><span class="cart-list-item-amount">' + items[i].quantity + ' ' + items[i].product.stockType + ' - </span>' + IdeaApp.helpers.formatMoney(items[i].price) + ' ' + mainCurrency + '</div>';
						output += '</div>';
						output += '<a href="javascript:void(0);" class="cart-list-item-delete" data-product-id="' + items[i].product.id + '" data-id="' + items[i].id + '" data-selector="cart-item-delete"><i class="far fa-trash-alt"></i></a>';
						output += '</div>';
					}
					output += '</div>';
					output += '<div class="cart-content-total-price"><span>{{ theme.settings.cart_popup_total_title }}</span><div>' + IdeaApp.helpers.formatMoney(IdeaCart.totalPrice) + ' ' + mainCurrency + '</div></div>';
					output += '<div class="cart-content-button"><a href="'+IdeaApp.routing.generate('/sepet')+'" class="btn btn-primary btn-block">{{ theme.settings.cart_popup_buy_button }}</a></div>';
					output += '<div class="cart-content-button mb-0"><a href="javascript:void(0);" class="btn btn-block btn-secondary" data-selector="openbox-close">{{ theme.settings.cart_popup_continue_button }}</a></div>';
				} else {
					var output = '<div class="cart-content-empty">';
					output += '<div class="cart-content-title">{{ theme.settings.cart_popup_title }}</div>';
					output += '<div class="cart-content-subtitle">{{ theme.settings.cart_popup_empty_title }}</div>';
					output += '<div class="cart-content-empty-icon"><img src="{{ themeAsset('images/icon-cart.svg') }}" /></div>';
					output += '<div class="cart-content-button mb-0"><a href="javascript:void(0);" class="btn btn-primary btn-block" data-selector="openbox-close">{{ theme.settings.cart_popup_start_shopping_button }}</a></div>';
					output += '</div>';
				}
				$('[data-selector="cart-content"]').html(output);
			},
			cartItemDelete: function(element) {
				IdeaCart.deleteItem(element, element.attr('data-id'));
			},
			
			/* @Cart */
			showCartButtons: function (productId) {
				$('[data-selector="add-to-cart"][data-product-id="' + productId + '"]').each(function () {
					var context = $(this).attr('data-context');
					if (context == 'quick') {
						$(this).attr('href', 'javascript:void(0);').removeAttr('data-disabled');
					} else {
						IdeaApp.helpers.enableElement($(this));
						if (context == 'detail') {
							$(this).html('{{ theme.settings.addtocart_button }}').addClass('add-to-cart-button').removeClass('no-stock-button');
							$('.quick-order-button').parent().show();
						}
					}
				});
			},

			hideCartButtons: function (productId) {
				$('[data-selector="add-to-cart"][data-product-id="' + productId + '"]').each(function () {
					var context = $(this).attr('data-context');
					if (context == 'quick') {
						$(this).attr('href', IdeaApp.routing.generate('/sepet')).attr('data-disabled', 'true');
					} else {
						IdeaApp.helpers.disableElement($(this));
						if (context == 'detail') {
							$(this).html('{{ theme.settings.incart_button }}').removeClass('add-to-cart-button').addClass('no-stock-button');
							$('.quick-order-button').parent().hide();
						}
					}
				});
			},

			overrideListeners: function () {
				var self = this;
				IdeaCart.listeners.prePersist = function (element) {
					element.addClass('btn-loading');
				};

				IdeaCart.listeners.postPersist = function (element, response) {
					element.removeClass('btn-loading');
					if (!response.success) {
						return;
					}
					self.updateCartContainer();
					if (IdeaCart.validContextList.indexOf(element.attr('data-context')) !== -1) {
						if (response.item.product.stockAmount <= IdeaCart.helpers.getItemTotalQuantity(response.item.product.id)) {
							self.hideCartButtons(response.item.product.id);
						}
						$("body").append('<div class="shopping-information-cart"><div class="shopping-information-cart-inside"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><circle cx="26" cy="26" r="25" fill="none"/><path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/></svg>Sepetinize Eklenmiştir</div></div>');
						setTimeout(function(){
							$('.shopping-information-cart').fadeOut(200).remove();
						},2000);
					}
				};
				IdeaCart.listeners.postUpdate = function (element, response) {
					if (!response.success) {
						return;
					}
					if (response.item.product.stockAmount <= IdeaCart.helpers.getItemTotalQuantity(response.item.product.id)) {
						self.hideCartButtons(response.item.product.id);
					} else {
						self.showCartButtons(response.item.product.id);
					}
					self.updateCartContainer();
				};

				IdeaCart.listeners.preRemove = function (element) {
					element.addClass('btn-loading');
				};

				IdeaCart.listeners.postRemove = function (element, response) {
					element.removeClass('btn-loading');
					if (!response.success) {
						return;
					}
					self.showCartButtons(element.attr('data-product-id'));
					self.updateCartContainer();
				};
			}
		},
		
		footerMenu: function(element) {
			var parentElement = element.parent();
			var containerElement = element.parents('.footer-menu-container');
			if(parentElement.hasClass('active')) {
				containerElement.find('.footer-menu').removeClass('active');
				parentElement.removeClass('active');
			} else {
				containerElement.find('.footer-menu').removeClass('active');
				parentElement.addClass('active');
			}
		},


		eventListener: function () {
			var self = this;
			$(document).on('click', '#scroll-top', function () {
				self.scrollTop();
			});
			$(window).scroll(function () {
				self.scrollToggle($(this));
			});
			$(document).on('click tap', '[data-selector="cart-item-delete"]', function() {
				self.cart.cartItemDelete($(this))
			});
			$(document).on('click tap', '[data-selector="openbox-close"]', function() {
				openBox.reset();
			});
			$(document).on('click tap', '[data-menu-type="accordion"] .footer-menu-title', function() {
				self.footerMenu($(this));
			});
		}
	}
})(jQuery, window);

$(function () {
	IdeaTheme.init();
});

function ideaExportTranslationBarDecorator() {
	IdeaTheme.ideaExport.init();
}